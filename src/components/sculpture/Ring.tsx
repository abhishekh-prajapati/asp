import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SCULPTURE_CONFIG, type Vec3 } from './config';

interface RingProps {
  variant: 'offWhite' | 'navy';
  outerRadius: number;
  innerRadius: number;
  depth: number;
  bevel: number;
  position: Vec3;
  rotation: Vec3;
  introOffset: Vec3;
  spinSpeed: number;
  introProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export function Ring({
  variant,
  outerRadius,
  innerRadius,
  depth,
  bevel,
  position,
  rotation,
  introOffset,
  spinSpeed,
  introProgressRef,
  reducedMotion,
}: RingProps) {
  const outerRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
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
      bevelSegments: 5,
      curveSegments: 96,
    });
    geo.center();
    return geo;
  }, [outerRadius, innerRadius, depth, bevel]);

  useFrame((_, delta) => {
    const outer = outerRef.current;
    if (outer) {
      const ease = 1 - Math.pow(1 - introProgressRef.current, 3);
      const inv = 1 - ease;
      outer.position.set(
        position[0] + introOffset[0] * inv,
        position[1] + introOffset[1] * inv,
        position[2] + introOffset[2] * inv
      );
    }

    if (spinRef.current && !reducedMotion) {
      spinRef.current.rotation.z += delta * spinSpeed;
    }
  });

  const isNavy = variant === 'navy';

  return (
    <group ref={outerRef} position={position} rotation={rotation}>
      <mesh ref={spinRef} geometry={geometry} castShadow receiveShadow>
        {isNavy ? (
          <meshPhysicalMaterial
            color={SCULPTURE_CONFIG.colors.navy}
            metalness={0.9}
            roughness={0.24}
            clearcoat={0.4}
            clearcoatRoughness={0.18}
            envMapIntensity={1.4}
          />
        ) : (
          <meshStandardMaterial
            color={SCULPTURE_CONFIG.colors.offWhite}
            roughness={0.62}
            metalness={0.04}
            envMapIntensity={0.9}
          />
        )}
      </mesh>
    </group>
  );
}
