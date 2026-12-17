import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const CORE_COLORS = {
  navy: '#14356a',
  navyDeep: '#0c2347',
  accentBlue: '#60a5fa',
  silver: '#e4e7ec',
  ceramic: '#f4f5f7',
  glassTint: '#e8f2ff',
  shadow: '#14356a',
};

const ORBIT_MODULES = [
  { angle: 0, radius: 2.34, y: 0.55, size: 0.25, variant: 'glass' as const, speed: 0.28 },
  { angle: (Math.PI * 2) / 6, radius: 2.48, y: -0.42, size: 0.22, variant: 'navy' as const, speed: 0.24 },
  { angle: (Math.PI * 4) / 6, radius: 2.3, y: 0.72, size: 0.2, variant: 'ceramic' as const, speed: 0.31 },
  { angle: Math.PI, radius: 2.44, y: -0.56, size: 0.24, variant: 'glass' as const, speed: 0.26 },
  { angle: (Math.PI * 8) / 6, radius: 2.32, y: 0.32, size: 0.19, variant: 'navy' as const, speed: 0.29 },
  { angle: (Math.PI * 10) / 6, radius: 2.5, y: -0.26, size: 0.22, variant: 'ceramic' as const, speed: 0.25 },
];

function createMachinedRingGeometry(
  outerRadius: number,
  innerRadius: number,
  depth: number,
  bevel: number
) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerRadius, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, depth - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 96,
  });
  geo.center();
  return geo;
}

export function AutomationCoreScene() {
  const rootRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const midRingRef = useRef<THREE.Group>(null);
  const moduleRefs = useRef<(THREE.Mesh | null)[]>([]);
  const introRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const outerRingGeo = useMemo(() => createMachinedRingGeometry(1.72, 1.56, 0.14, 0.022), []);
  const midRingGeo = useMemo(() => createMachinedRingGeometry(1.36, 1.24, 0.11, 0.018), []);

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

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (!reducedMotion && introRef.current < 1) {
      introRef.current = Math.min(1, introRef.current + dt / 1.4);
    }
    const ease = 1 - Math.pow(1 - introRef.current, 3);

    // Whole engine float + smooth damped mouse parallax
    const root = rootRef.current;
    if (root) {
      const scale = 0.72 + 0.28 * ease;
      root.scale.setScalar(scale);

      const floatY = reducedMotion ? 0 : Math.sin(t * 0.85) * 0.14;
      root.position.y = THREE.MathUtils.lerp(root.position.y, floatY, 1 - Math.exp(-dt * 4));

      const maxTilt = (10 * Math.PI) / 180;
      const targetRotY = reducedMotion ? 0 : state.pointer.x * maxTilt;
      const targetRotX = reducedMotion ? 0 : -state.pointer.y * maxTilt * 0.85;
      const damp = 1 - Math.exp(-dt * 3.8);

      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, targetRotY, damp);
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, targetRotX, damp);
    }

    if (reducedMotion) return;

    // Core slow precision rotation
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = t * 0.28;
      innerCoreRef.current.rotation.x = Math.sin(t * 0.4) * 0.18 + 0.35;
    }

    // Gyroscopic counter-rotating rings
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.22;
      outerRingRef.current.rotation.x = 1.12 + Math.sin(t * 0.35) * 0.08;
    }

    if (midRingRef.current) {
      midRingRef.current.rotation.z = -t * 0.34;
      midRingRef.current.rotation.y = 0.52 + Math.cos(t * 0.4) * 0.1;
    }

    // Orbiting modular software nodes (true circular orbit safely outside outer ring r=1.72)
    ORBIT_MODULES.forEach((mod, i) => {
      const mesh = moduleRefs.current[i];
      if (!mesh) return;
      const a = mod.angle + t * mod.speed;
      mesh.position.set(
        Math.cos(a) * mod.radius,
        mod.y + Math.sin(t * 1.1 + i) * 0.1,
        Math.sin(a) * mod.radius
      );
      mesh.rotation.x = t * 0.4 + i;
      mesh.rotation.y = t * 0.5 + i;
    });
  });

  return (
    <>
      {/* Studio Softbox Lighting */}
      <ambientLight intensity={0.45} color="#f8fafc" />
      <directionalLight position={[-5, 7, 6]} intensity={1.1} color="#ffffff" />
      <directionalLight position={[5, -2, 4]} intensity={0.55} color="#bfdbfe" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#ffffff"
          position={[-5, 6, 4]}
          scale={[10, 7, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#dbeafe"
          position={[6, 2, 4]}
          scale={[8, 6, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.3}
          color="#93c5fd"
          position={[0, 1, -6]}
          scale={7}
          target={[0, 0, 0]}
        />
      </Environment>

      {/* Main Precision Automation Core */}
      <group ref={rootRef}>
        {/* Central Processor Core: Frosted Glass Outer Shell + Machined Navy Inner Core + Light-Blue Accent Inlays */}
        <group ref={innerCoreRef} rotation={[0.35, 0.55, 0.15]}>
          {/* Inner machined deep-navy core */}
          <RoundedBox args={[0.72, 0.72, 0.72]} radius={0.12} smoothness={5}>
            <meshPhysicalMaterial
              color={CORE_COLORS.navy}
              metalness={0.88}
              roughness={0.2}
              clearcoat={0.85}
              clearcoatRoughness={0.12}
              envMapIntensity={1.45}
            />
          </RoundedBox>

          {/* Subtle glowing light-blue precision circuit seams on 3 axes */}
          <mesh>
            <boxGeometry args={[0.76, 0.045, 0.76]} />
            <meshStandardMaterial
              color={CORE_COLORS.accentBlue}
              emissive={CORE_COLORS.accentBlue}
              emissiveIntensity={0.75}
              roughness={0.2}
            />
          </mesh>
          <mesh>
            <boxGeometry args={[0.045, 0.76, 0.76]} />
            <meshStandardMaterial
              color={CORE_COLORS.accentBlue}
              emissive={CORE_COLORS.accentBlue}
              emissiveIntensity={0.75}
              roughness={0.2}
            />
          </mesh>

          {/* Outer frosted glass housing */}
          <RoundedBox args={[1.08, 1.08, 1.08]} radius={0.16} smoothness={6}>
            <meshPhysicalMaterial
              color={CORE_COLORS.glassTint}
              transmission={0.94}
              roughness={0.22}
              thickness={1.2}
              ior={1.45}
              attenuationColor="#93c5fd"
              attenuationDistance={2.5}
              clearcoat={1}
              clearcoatRoughness={0.1}
              envMapIntensity={1.35}
            />
          </RoundedBox>
        </group>

        {/* Outer Brushed Silver Gyro Ring with Navy Precision Nodes */}
        <group ref={outerRingRef} rotation={[1.12, 0.22, 0]}>
          <mesh geometry={outerRingGeo}>
            <meshPhysicalMaterial
              color={CORE_COLORS.silver}
              metalness={0.78}
              roughness={0.28}
              clearcoat={0.5}
              envMapIntensity={1.3}
            />
          </mesh>
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((ang) => (
            <mesh
              key={ang}
              position={[Math.cos(ang) * 1.64, Math.sin(ang) * 1.64, 0]}
            >
              <sphereGeometry args={[0.085, 32, 32]} />
              <meshPhysicalMaterial
                color={CORE_COLORS.navy}
                metalness={0.9}
                roughness={0.16}
                clearcoat={1}
              />
            </mesh>
          ))}
        </group>

        {/* Middle Anodized Navy Ring with Light-Blue Pulse Nodes */}
        <group ref={midRingRef} rotation={[0.42, 0.52, 0.85]}>
          <mesh geometry={midRingGeo}>
            <meshPhysicalMaterial
              color={CORE_COLORS.navy}
              metalness={0.9}
              roughness={0.22}
              clearcoat={0.65}
              clearcoatRoughness={0.14}
              envMapIntensity={1.5}
            />
          </mesh>
          {[0, Math.PI].map((ang) => (
            <mesh
              key={ang}
              position={[Math.cos(ang) * 1.3, Math.sin(ang) * 1.3, 0]}
            >
              <sphereGeometry args={[0.065, 24, 24]} />
              <meshStandardMaterial
                color={CORE_COLORS.accentBlue}
                emissive={CORE_COLORS.accentBlue}
                emissiveIntensity={0.9}
              />
            </mesh>
          ))}
        </group>

        {/* 6 Orbiting Modular Software Cubes */}
        {ORBIT_MODULES.map((mod, i) => (
          <mesh
            key={i}
            ref={(el) => {
              moduleRefs.current[i] = el;
            }}
            position={[
              Math.cos(mod.angle) * mod.radius,
              mod.y,
              Math.sin(mod.angle) * mod.radius,
            ]}
          >
            <boxGeometry args={[mod.size, mod.size, mod.size]} />
            {mod.variant === 'navy' ? (
              <meshPhysicalMaterial
                color={CORE_COLORS.navy}
                metalness={0.88}
                roughness={0.18}
                clearcoat={0.9}
              />
            ) : mod.variant === 'glass' ? (
              <meshPhysicalMaterial
                color={CORE_COLORS.glassTint}
                transmission={0.92}
                roughness={0.24}
                thickness={0.6}
                ior={1.45}
                clearcoat={0.9}
              />
            ) : (
              <meshStandardMaterial
                color={CORE_COLORS.ceramic}
                roughness={0.55}
                metalness={0.08}
              />
            )}
          </mesh>
        ))}
      </group>

      {/* Soft Floating Elliptical Shadow */}
      <ContactShadows
        position={[0, -2.55, 0]}
        opacity={0.18}
        scale={8.5}
        blur={3.1}
        far={5}
        resolution={512}
        color={CORE_COLORS.shadow}
      />
    </>
  );
}

export default AutomationCoreScene;
