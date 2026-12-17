import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { SCULPTURE_CONFIG } from './config';
import { GlassCube } from './GlassCube';
import { Ring } from './Ring';
import { Block } from './Block';
import { Sphere } from './Sphere';
import { GlassPanel } from './GlassPanel';

interface SceneProps {
  transparent?: boolean;
}

export function Scene({ transparent = false }: SceneProps) {
  const clusterRef = useRef<THREE.Group>(null);
  const introProgressRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    if (media.matches) {
      introProgressRef.current = 1;
    }

    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
      if (event.matches) {
        introProgressRef.current = 1;
      }
    };

    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (!reducedMotion && introProgressRef.current < 1) {
      introProgressRef.current = Math.min(
        1,
        introProgressRef.current + dt / SCULPTURE_CONFIG.animation.introDuration
      );
    }

    const cluster = clusterRef.current;
    if (!cluster) return;

    const { clusterFloatAmplitude, clusterFloatSpeed, maxParallaxRad, parallaxDamping } =
      SCULPTURE_CONFIG.animation;

    // Gentle vertical sine float
    const targetY = reducedMotion
      ? 0
      : Math.sin(state.clock.elapsedTime * clusterFloatSpeed) * clusterFloatAmplitude;
    cluster.position.y = THREE.MathUtils.lerp(cluster.position.y, targetY, 1 - Math.exp(-dt * 4));

    // Subtle damped mouse parallax (clamped to max ~8 deg)
    const targetRotY = reducedMotion ? 0 : state.pointer.x * maxParallaxRad;
    const targetRotX = reducedMotion ? 0 : -state.pointer.y * maxParallaxRad * 0.8;

    const damp = 1 - Math.exp(-dt * parallaxDamping);
    cluster.rotation.y = THREE.MathUtils.lerp(cluster.rotation.y, targetRotY, damp);
    cluster.rotation.x = THREE.MathUtils.lerp(cluster.rotation.x, targetRotX, damp);
  });

  return (
    <>
      {!transparent && <color attach="background" args={[SCULPTURE_CONFIG.background]} />}

      {/* Soft diffused studio lighting */}
      <ambientLight intensity={0.35} color="#f8f9fc" />
      <directionalLight position={[-5, 7, 6]} intensity={0.95} color="#ffffff" />
      <directionalLight position={[6, 2, 4]} intensity={0.4} color="#d8e7ff" />

      <Environment resolution={256} frames={1}>
        {/* Large soft overhead-left key softbox */}
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#ffffff"
          position={[-5, 6, 4]}
          scale={[10, 7, 1]}
          target={[0, 0, 0]}
        />
        {/* Gentle cool right fill */}
        <Lightformer
          form="rect"
          intensity={1.35}
          color="#dbeafe"
          position={[7, 1.5, 3]}
          scale={[8, 6, 1]}
          target={[0, 0, 0]}
        />
        {/* Soft rim & underside bounce for crisp glass edges */}
        <Lightformer
          form="ring"
          intensity={1.1}
          color="#eef3fb"
          position={[0, 2, -7]}
          scale={8}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.75}
          color="#f3f4f6"
          position={[0, -5, 2]}
          scale={[12, 6, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      {/* Main Floating Cluster */}
      <group ref={clusterRef}>
        <GlassCube
          {...SCULPTURE_CONFIG.glassCube}
          introProgressRef={introProgressRef}
          reducedMotion={reducedMotion}
        />

        <Ring
          variant="offWhite"
          {...SCULPTURE_CONFIG.rings.offWhite}
          introProgressRef={introProgressRef}
          reducedMotion={reducedMotion}
        />

        <Ring
          variant="navy"
          {...SCULPTURE_CONFIG.rings.navy}
          introProgressRef={introProgressRef}
          reducedMotion={reducedMotion}
        />

        {SCULPTURE_CONFIG.blocks.map((block) => (
          <Block
            key={block.id}
            size={block.size}
            radius={block.radius}
            position={block.position}
            rotation={block.rotation}
            introOffset={block.introOffset}
            driftPhase={block.driftPhase}
            driftAmp={block.driftAmp}
            introProgressRef={introProgressRef}
            reducedMotion={reducedMotion}
          />
        ))}

        {SCULPTURE_CONFIG.spheres.map((sphere) => (
          <Sphere
            key={sphere.id}
            variant={sphere.variant}
            radius={sphere.radius}
            position={sphere.position}
            introOffset={sphere.introOffset}
            driftPhase={sphere.driftPhase}
            driftAmp={sphere.driftAmp}
            introProgressRef={introProgressRef}
            reducedMotion={reducedMotion}
          />
        ))}

        {SCULPTURE_CONFIG.glassPanels.map((panel) => (
          <GlassPanel
            key={panel.id}
            width={panel.width}
            height={panel.height}
            thickness={panel.thickness}
            cornerRadius={panel.cornerRadius}
            position={panel.position}
            rotation={panel.rotation}
            introOffset={panel.introOffset}
            driftPhase={panel.driftPhase}
            driftAmp={panel.driftAmp}
            introProgressRef={introProgressRef}
            reducedMotion={reducedMotion}
          />
        ))}
      </group>

      {/* Soft blurred floating elliptical contact shadow well below the cluster */}
      <ContactShadows
        position={[0, -2.45, 0]}
        opacity={0.28}
        scale={11.5}
        blur={2.85}
        far={5.5}
        resolution={512}
        color={SCULPTURE_CONFIG.colors.shadow}
      />
    </>
  );
}

export default Scene;
