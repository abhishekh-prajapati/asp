import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SCULPTURE_CONFIG, type Vec3 } from './config';

interface GlassPanelProps {
  width: number;
  height: number;
  thickness: number;
  cornerRadius: number;
  position: Vec3;
  rotation: Vec3;
  introOffset: Vec3;
  driftPhase: number;
  driftAmp: number;
  introProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export function GlassPanel({
  width,
  height,
  thickness,
  cornerRadius,
  position,
  rotation,
  introOffset,
  driftPhase,
  driftAmp,
  introProgressRef,
  reducedMotion,
}: GlassPanelProps) {
  const groupRef = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const w = width;
    const h = height;
    const r = Math.min(cornerRadius, w / 2, h / 2);
    const hw = w / 2;
    const hh = h / 2;

    const shape = new THREE.Shape();
    shape.moveTo(-hw + r, -hh);
    shape.lineTo(hw - r, -hh);
    shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
    shape.lineTo(hw, hh - r);
    shape.quadraticCurveTo(hw, hh, hw - r, hh);
    shape.lineTo(-hw + r, hh);
    shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
    shape.lineTo(-hw, -hh + r);
    shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

    const bevel = Math.min(0.009, thickness * 0.2);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.01, thickness - bevel * 2),
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 3,
      curveSegments: 24,
    });
    geo.center();
    return geo;
  }, [width, height, thickness, cornerRadius]);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;

    const ease = 1 - Math.pow(1 - introProgressRef.current, 3);
    const inv = 1 - ease;
    const t = state.clock.elapsedTime;
    const driftY = reducedMotion ? 0 : Math.sin(t * 0.8 + driftPhase) * driftAmp;
    const driftZ = reducedMotion ? 0 : Math.cos(t * 0.55 + driftPhase) * (driftAmp * 0.5);

    group.position.set(
      position[0] + introOffset[0] * inv,
      position[1] + introOffset[1] * inv + driftY,
      position[2] + introOffset[2] * inv + driftZ
    );
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color={SCULPTURE_CONFIG.colors.glassTint}
          transmission={0.94}
          roughness={0.28}
          thickness={0.4}
          ior={1.45}
          attenuationColor={SCULPTURE_CONFIG.colors.glassAttenuation}
          attenuationDistance={3.0}
          clearcoat={0.8}
          clearcoatRoughness={0.14}
          envMapIntensity={1.35}
        />
      </mesh>
    </group>
  );
}
