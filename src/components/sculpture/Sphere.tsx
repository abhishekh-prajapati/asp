import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh } from 'three';
import { SCULPTURE_CONFIG, type Vec3 } from './config';

interface SphereProps {
  variant: 'navy' | 'offWhite';
  radius: number;
  position: Vec3;
  introOffset: Vec3;
  driftPhase: number;
  driftAmp: number;
  introProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export function Sphere({
  variant,
  radius,
  position,
  introOffset,
  driftPhase,
  driftAmp,
  introProgressRef,
  reducedMotion,
}: SphereProps) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const ease = 1 - Math.pow(1 - introProgressRef.current, 3);
    const inv = 1 - ease;
    const t = state.clock.elapsedTime;
    const driftY = reducedMotion ? 0 : Math.sin(t * 0.95 + driftPhase) * driftAmp;
    const driftX = reducedMotion ? 0 : Math.cos(t * 0.65 + driftPhase) * (driftAmp * 0.5);

    mesh.position.set(
      position[0] + introOffset[0] * inv + driftX,
      position[1] + introOffset[1] * inv + driftY,
      position[2] + introOffset[2] * inv
    );
  });

  const isNavy = variant === 'navy';

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <sphereGeometry args={[radius, 64, 64]} />
      {isNavy ? (
        <meshPhysicalMaterial
          color={SCULPTURE_CONFIG.colors.navy}
          metalness={0.88}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={1.5}
        />
      ) : (
        <meshStandardMaterial
          color={SCULPTURE_CONFIG.colors.offWhite}
          roughness={0.66}
          metalness={0.02}
          envMapIntensity={0.85}
        />
      )}
    </mesh>
  );
}
