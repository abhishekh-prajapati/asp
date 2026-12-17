import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 22000;

export interface HoverState {
  active: boolean;
  x: number;
  y: number;
}

const VERTEX_SHADER = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
uniform float uHalfWidth;
uniform float uHalfHeight;
uniform float uMorph;
uniform float uStreamTopFrac;
uniform float uWordAspect;

attribute vec3 aWordPos;
attribute vec3 aSpreadPos;
attribute float aRandom;
attribute float aSize;

varying float vMorph;
varying float vAmbient;
varying float vRandom;
varying float vBandCore;

void main() {
  // Lower hero band bounds strictly below the CTA buttons with clean top & bottom padding
  float bandTopY = mix(uHalfHeight, -uHalfHeight, clamp(uStreamTopFrac, 0.35, 0.78));
  float bandBottomY = -uHalfHeight * 0.90;
  float bandHeight = max(0.75, bandTopY - bandBottomY);
  float streamBaseY = (bandTopY + bandBottomY) * 0.5;
  float streamVerticalScale = clamp(bandHeight * 0.42, 0.28, 0.88);

  // 1. Thick horizontal particle stream flowing Right -> Left inside the lower hero band
  float speed = 0.85 + aRandom * 0.65;
  float span = uHalfWidth * 2.3;
  float rawX = position.x * uHalfWidth * 1.15 - uTime * speed;
  float flowX = mod(rawX + uHalfWidth * 1.15, span) - uHalfWidth * 1.15;

  float wave = (sin(flowX * 0.7 + uTime * 1.05 + aRandom * 3.0) * 0.14
             + cos(flowX * 1.3 - uTime * 0.7) * 0.04) * streamVerticalScale;
  vec3 streamPos = vec3(flowX, streamBaseY + position.y * streamVerticalScale + wave, position.z);

  // 2. Ambient dots (~14%) already softly spread & drifting all over the screen
  float isAmbient = step(0.86, aRandom);
  float driftX = sin(uTime * 0.35 + aRandom * 18.0) * 0.16;
  float driftY = cos(uTime * 0.3 + aRandom * 24.0) * 0.16;
  vec3 ambientPos = vec3(
    aSpreadPos.x * uHalfWidth * 1.06 + driftX,
    aSpreadPos.y * uHalfHeight * 1.06 + driftY,
    aSpreadPos.z
  );

  // 3. Target "[ASP-LOGO]SPORD" wordmark fitted cleanly inside both width and lower-band height
  float maxScaleByW = uHalfWidth * 0.41;
  float maxScaleByH = (bandHeight * 0.36) / max(uWordAspect, 0.14);
  float wordScale = clamp(min(maxScaleByW, maxScaleByH), 0.95, 3.15);
  vec3 wordPos = vec3(0.0, streamBaseY, 0.0) + aWordPos * wordScale;

  // Slow, staggered organic morph into [LOGO]SPORD on hover (ambient dots stay softly drifting)
  float stagger = aRandom * 0.36;
  float hoverMorph = clamp((uMorph - stagger) / 0.64, 0.0, 1.0);
  hoverMorph = hoverMorph * hoverMorph * (3.0 - 2.0 * hoverMorph);
  float wordMorph = hoverMorph * (1.0 - isAmbient);

  // Gentle swirling curl mid-flight
  float swirl = sin(wordMorph * 3.14159265) * 0.48;
  float angle = aRandom * 6.28318 + uTime * 1.0;
  vec3 swirlOffset = vec3(cos(angle), sin(angle), cos(angle * 0.7)) * swirl * (0.35 + aRandom * 0.5);

  vec3 activePos = mix(streamPos, wordPos, wordMorph) + swirlOffset;
  vec3 finalPos = mix(activePos, ambientPos, isAmbient);

  vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  vMorph = wordMorph;
  vAmbient = isAmbient;
  vRandom = aRandom;
  vBandCore = 1.0 - smoothstep(0.0, 0.72, abs(position.y));

  // Crisp smaller dots when assembled into [LOGO]SPORD so letters stay sharp
  float sizeScale = mix(mix(1.25, 0.72, wordMorph), 0.95, isAmbient);
  float baseSize = aSize * uPixelRatio * sizeScale;
  gl_PointSize = clamp(baseSize * (6.8 / -mvPosition.z), 1.6, 6.2);
}
`;

const FRAGMENT_SHADER = /* glsl */ `
varying float vMorph;
varying float vAmbient;
varying float vRandom;
varying float vBandCore;

void main() {
  vec2 cxy = 2.0 * gl_PointCoord - 1.0;
  float r = dot(cxy, cxy);
  if (r > 1.0) discard;

  float soft = pow(1.0 - r, 1.5);
  float sparkle = smoothstep(0.7, 0.99, vRandom);

  vec3 deepInk = vec3(0.05, 0.1, 0.2);
  vec3 brandNavy = vec3(0.078, 0.208, 0.416); // #14356a
  vec3 lightBlue = vec3(0.376, 0.647, 0.98);  // #60a5fa

  vec3 streamCol = mix(deepInk, brandNavy, 0.45 + vBandCore * 0.35);
  streamCol = mix(streamCol, lightBlue, sparkle * 0.8);

  vec3 wordCol = mix(brandNavy, lightBlue, sparkle * 0.22);
  vec3 ambientCol = mix(brandNavy, lightBlue, 0.35 + sparkle * 0.65);

  vec3 activeCol = mix(streamCol, wordCol, vMorph);
  vec3 color = mix(activeCol, ambientCol, vAmbient);

  float streamAlpha = soft * (0.28 + vBandCore * 0.52 + sparkle * 0.2);
  float wordAlpha = soft * 0.96;
  float ambientAlpha = soft * (0.18 + sparkle * 0.38);

  float activeAlpha = mix(streamAlpha, wordAlpha, vMorph);
  float alpha = mix(activeAlpha, ambientAlpha, vAmbient);

  gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.96));
}
`;

interface ParticleLogoStreamProps {
  hoverRef: React.MutableRefObject<HoverState>;
  streamTopFraction?: number;
}

export function ParticleLogoStream({
  hoverRef,
  streamTopFraction = 0.56,
}: ParticleLogoStreamProps) {
  const { viewport } = useThree();
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const wordAspectRef = useRef(0.24);

  const geometry = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const wordPositions = new Float32Array(PARTICLE_COUNT * 3);
    const spreadPositions = new Float32Array(PARTICLE_COUNT * 3);
    const randoms = new Float32Array(PARTICLE_COUNT);
    const sizes = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const u1 = Math.max(0.0001, Math.random());
      const u2 = Math.random();
      const gauss = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);

      positions[i * 3] = Math.random() * 2 - 1;
      positions[i * 3 + 1] = THREE.MathUtils.clamp(gauss * 0.26, -0.78, 0.78);
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.45;

      // Ambient full-screen dots
      spreadPositions[i * 3] = Math.random() * 2 - 1;
      spreadPositions[i * 3 + 1] = Math.random() * 2 - 1;
      spreadPositions[i * 3 + 2] = (Math.random() - 0.5) * 1.8;

      // Initial fallback before logo+text canvas sampling completes
      wordPositions[i * 3] = (Math.random() - 0.5) * 2.0;
      wordPositions[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
      wordPositions[i * 3 + 2] = 0;

      randoms[i] = Math.random();
      sizes[i] = 1.4 + Math.pow(Math.random(), 2.0) * 1.8;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aWordPos', new THREE.BufferAttribute(wordPositions, 3));
    geo.setAttribute('aSpreadPos', new THREE.BufferAttribute(spreadPositions, 3));
    geo.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uHalfWidth: { value: 6 },
      uHalfHeight: { value: 3.5 },
      uMorph: { value: 0 },
      uStreamTopFrac: { value: streamTopFraction },
      uWordAspect: { value: 0.24 },
    }),
    []
  );

  // Render "[ASP-LOGO]SPORD" onto an offscreen canvas and sample its exact pixels
  useEffect(() => {
    let cancelled = false;

    const buildWordmarkTargets = async () => {
      try {
        await document.fonts.ready;
      } catch {
        // Proceed with fallback font if document.fonts is unavailable
      }

      const img = new Image();
      img.src = '/logo.png?v=2';
      img.onload = () => {
        if (cancelled) return;

        const cw = 900;
        const ch = 220;
        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.clearRect(0, 0, cw, ch);

        const fontSize = 136;
        ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
        ctx.fillStyle = '#14356a';
        ctx.textBaseline = 'alphabetic';

        const restText = 'SPORD';
        const metrics = ctx.measureText(restText);
        const capHeight = metrics.actualBoundingBoxAscent || fontSize * 0.72;
        const baselineY = ch * 0.5 + capHeight * 0.5;

        // Match logo height tightly to "SPORD" cap-height with snug typographic kerning
        const logoH = capHeight * 1.03;
        const logoW = logoH * (img.naturalWidth / img.naturalHeight);
        const gap = -12;
        const totalW = logoW + gap + metrics.width;
        const startX = (cw - totalW) * 0.5;

        // Draw ASP logo as the "A", aligned cleanly to the same baseline as "SPORD"
        ctx.drawImage(img, startX, baselineY - logoH + 1, logoW, logoH);
        ctx.fillText(restText, startX + logoW + gap, baselineY);

        const { data } = ctx.getImageData(0, 0, cw, ch);

        let minX = cw;
        let maxX = 0;
        let minY = ch;
        let maxY = 0;
        const rawPoints: [number, number][] = [];

        for (let y = 0; y < ch; y++) {
          for (let x = 0; x < cw; x++) {
            const alpha = data[(y * cw + x) * 4 + 3];
            if (alpha > 45) {
              rawPoints.push([x, y]);
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (rawPoints.length === 0) return;

        const spanW = Math.max(1, maxX - minX);
        const spanH = Math.max(1, maxY - minY);
        wordAspectRef.current = spanH / spanW;
        const centerX = (minX + maxX) * 0.5;
        const centerY = (minY + maxY) * 0.5;

        // Normalize so total width spans [-1, 1] while preserving true aspect ratio
        const attr = geometry.getAttribute('aWordPos') as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const pt = rawPoints[Math.floor(Math.random() * rawPoints.length)];
          arr[i * 3] = ((pt[0] - centerX) / (spanW * 0.5)) + (Math.random() - 0.5) * 0.004;
          arr[i * 3 + 1] = -((pt[1] - centerY) / (spanW * 0.5)) + (Math.random() - 0.5) * 0.004;
          arr[i * 3 + 2] = (Math.random() - 0.5) * 0.03;
        }
        attr.needsUpdate = true;
      };
    };

    buildWordmarkTargets();
    return () => {
      cancelled = true;
    };
  }, [geometry]);

  useFrame((_, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    const dt = Math.min(delta, 0.05);
    const halfW = viewport.width * 0.5;
    const halfH = viewport.height * 0.5;
    mat.uniforms.uHalfWidth.value = halfW;
    mat.uniforms.uHalfHeight.value = halfH;
    mat.uniforms.uStreamTopFrac.value = streamTopFraction;
    mat.uniforms.uWordAspect.value = wordAspectRef.current;
    mat.uniforms.uTime.value += dt;

    const hover = hoverRef.current;
    const targetMorph = hover.active ? 1 : 0;
    // Slow graceful assembly into [LOGO]SPORD, smooth release back into flow
    const morphRate = hover.active ? 1.15 : 1.75;
    mat.uniforms.uMorph.value = THREE.MathUtils.lerp(
      mat.uniforms.uMorph.value,
      targetMorph,
      1 - Math.exp(-dt * morphRate)
    );
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

export default ParticleLogoStream;
