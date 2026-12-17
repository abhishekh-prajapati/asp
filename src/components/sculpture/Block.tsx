import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import type { Group } from 'three';
import { SCULPTURE_CONFIG, type Vec3 } from './config';

interface BlockProps {
  size: Vec3;
  radius: number;
  position: Vec3;
  rotation: Vec3;
  introOffset: Vec3;
  driftPhase: number;
  driftAmp: number;
  introProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export function Block({
  size,
  radius,
  position,
  rotation,
  introOffset,
  driftPhase,
  driftAmp,
  introProgressRef,
  reducedMotion,
}: BlockProps) {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;

    const ease = 1 - Math.pow(1 - introProgressRef.current, 3);
    const inv = 1 - ease;
    const t = state.clock.elapsedTime;
    const driftY = reducedMotion ? 0 : Math.sin(t * 0.85 + driftPhase) * driftAmp;
    const driftX = reducedMotion ? 0 : Math.cos(t * 0.6 + driftPhase) * (driftAmp * 0.45);

    group.position.set(
      position[0] + introOffset[0] * inv + driftX,
      position[1] + introOffset[1] * inv + driftY,
      position[2] + introOffset[2] * inv
    );
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <RoundedBox args={size} radius={radius} smoothness={6} castShadow receiveShadow>
        <meshStandardMaterial
          color={SCULPTURE_CONFIG.colors.offWhite}
          roughness={0.68}
          metalness={0.02}
          envMapIntensity={0.85}
        />
      </RoundedBox>
    </group>
  );
}
