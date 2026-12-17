import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import type { Group } from 'three';
import { SCULPTURE_CONFIG, type Vec3 } from './config';

interface GlassCubeProps {
  size: number;
  radius: number;
  position: Vec3;
  rotation: Vec3;
  introOffset: Vec3;
  introProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export function GlassCube({
  size,
  radius,
  position,
  rotation,
  introOffset,
  introProgressRef,
  reducedMotion,
}: GlassCubeProps) {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;

    const ease = 1 - Math.pow(1 - introProgressRef.current, 3);
    const inv = 1 - ease;
    const t = state.clock.elapsedTime;
    const driftY = reducedMotion ? 0 : Math.sin(t * 0.9) * 0.04;

    group.position.set(
      position[0] + introOffset[0] * inv,
      position[1] + introOffset[1] * inv + driftY,
      position[2] + introOffset[2] * inv
    );

    group.rotation.set(
      rotation[0] + (reducedMotion ? 0 : Math.sin(t * 0.35) * 0.04),
      rotation[1] + (reducedMotion ? 0 : t * 0.06),
      rotation[2]
    );
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <RoundedBox args={[size, size, size]} radius={radius} smoothness={6}>
        <meshPhysicalMaterial
          color={SCULPTURE_CONFIG.colors.glassTint}
          transmission={0.98}
          roughness={0.35}
          thickness={1.5}
          ior={1.45}
          attenuationColor={SCULPTURE_CONFIG.colors.glassAttenuation}
          attenuationDistance={2.2}
          clearcoat={0.95}
          clearcoatRoughness={0.18}
          envMapIntensity={1.25}
        />
      </RoundedBox>
    </group>
  );
}
