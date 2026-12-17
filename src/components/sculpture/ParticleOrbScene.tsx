import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SIMPLEX_NOISE_GLSL = /* glsl */ `
vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 1.0 / 7.0;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
${SIMPLEX_NOISE_GLSL}

uniform float uTime;
uniform float uPixelRatio;

attribute float aRandom;
attribute float aSize;

varying float vShimmer;
varying float vFresnel;
varying float vDepth;
varying float vRandom;

void main() {
  // Mathematically perfect sphere of radius 1.85
  vec3 dir = normalize(position);
  vec3 spherePos = dir * 1.85;

  vec4 mvPosition = modelViewMatrix * vec4(spherePos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  // View-angle Fresnel for crisp spherical rim definition
  vec3 viewNormal = normalize(normalMatrix * dir);
  vec3 viewDir = normalize(-mvPosition.xyz);
  float fresnel = pow(1.0 - abs(dot(viewNormal, viewDir)), 1.7);

  // Subtle animated shimmer across the globe surface (without distorting geometry)
  float wave = snoise(dir * 2.1 + vec3(uTime * 0.22, -uTime * 0.14, uTime * 0.18));

  vShimmer = smoothstep(-0.35, 0.55, wave);
  vFresnel = fresnel;
  vDepth = smoothstep(-1.85, 1.85, spherePos.z);
  vRandom = aRandom;

  float baseSize = aSize * uPixelRatio * (0.92 + fresnel * 0.45);
  gl_PointSize = clamp(baseSize * (5.6 / -mvPosition.z), 1.0, 3.8);
}
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
varying float vShimmer;
varying float vFresnel;
varying float vDepth;
varying float vRandom;

void main() {
  vec2 cxy = 2.0 * gl_PointCoord - 1.0;
  float r = dot(cxy, cxy);
  if (r > 1.0) discard;

  float soft = pow(1.0 - r, 1.6);
  float accentSpark = smoothstep(0.75, 0.99, vRandom);

  vec3 deepInk = vec3(0.05, 0.09, 0.16);
  vec3 brandNavy = vec3(0.08, 0.21, 0.42);
  vec3 lightBlue = vec3(0.38, 0.65, 0.98);

  vec3 color = mix(deepInk, brandNavy, 0.4 + vShimmer * 0.45);
  color = mix(color, lightBlue, accentSpark * (0.45 + vFresnel * 0.55));

  float alpha = soft * (0.16 + vFresnel * 0.62 + vShimmer * 0.2) * (0.5 + vDepth * 0.5);
  gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.92));
}
`;

const PARTICLE_COUNT = 32000;

export function ParticleOrbScene() {
  const groupRef = useRef<THREE.Group>(null);
  const introRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const particleGeo = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const randoms = new Float32Array(PARTICLE_COUNT);
    const sizes = new Float32Array(PARTICLE_COUNT);

    // Uniform Fibonacci sphere distribution for a clean circular globe
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const y = 1 - (i / (PARTICLE_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;

      positions[i * 3] = Math.cos(theta) * radiusAtY;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * radiusAtY;

      randoms[i] = Math.random();
      sizes[i] = 1.0 + Math.pow(Math.random(), 2.2) * 1.4;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1));
    pGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    return pGeo;
  }, []);

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    }),
    []
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    if (media.matches) introRef.current = 1;

    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) introRef.current = 1;
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    return () => {
      particleGeo.dispose();
    };
  }, [particleGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (!reducedMotion && introRef.current < 1) {
      introRef.current = Math.min(1, introRef.current + dt / 1.4);
    }
    const ease = 1 - Math.pow(1 - introRef.current, 3);

    if (!reducedMotion) {
      particleUniforms.uTime.value += dt;
    }

    const group = groupRef.current;
    if (!group) return;

    const scale = 0.78 + 0.22 * ease;
    group.scale.setScalar(scale);

    const t = state.clock.elapsedTime;
    const floatY = reducedMotion ? 0 : Math.sin(t * 0.7) * 0.06;
    group.position.y = THREE.MathUtils.lerp(group.position.y, floatY, 1 - Math.exp(-dt * 4));

    // Smooth globe spin + subtle cursor parallax
    const maxTilt = (12 * Math.PI) / 180;
    const targetRotX = reducedMotion ? 0 : -state.pointer.y * maxTilt;
    const baseSpinY = reducedMotion ? 0 : t * 0.1;
    const targetRotY = baseSpinY + (reducedMotion ? 0 : state.pointer.x * maxTilt);

    const damp = 1 - Math.exp(-dt * 3.5);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, damp);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, damp);
  });

  return (
    <group ref={groupRef}>
      <points geometry={particleGeo}>
        <shaderMaterial
          vertexShader={PARTICLE_VERTEX_SHADER}
          fragmentShader={PARTICLE_FRAGMENT_SHADER}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </points>
    </group>
  );
}

export default ParticleOrbScene;
