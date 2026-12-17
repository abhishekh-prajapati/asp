import { Suspense, lazy, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import type { HoverState } from './ParticleLogoStream';

const LazyParticleLogoStream = lazy(() => import('./ParticleLogoStream'));

interface SculptureCanvasProps {
  className?: string;
  streamTopFraction?: number;
}

const RELEASE_DISTANCE_PX = 28;
const SETTLE_DELAY_MS = 150;

export function SculptureCanvas({
  className = '',
  streamTopFraction = 0.56,
}: SculptureCanvasProps) {
  const hoverRef = useRef<HoverState>({ active: false, x: 0, y: 0 });
  const lockedPosRef = useRef<{ x: number; y: number } | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  const clearSettleTimer = () => {
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearSettleTimer();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX;
    const clientY = e.clientY;
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    const pointerTopFraction = (clientY - rect.top) / Math.max(1, rect.height);

    // If particles have spread and user moves the mouse, smoothly gather back into the flow
    if (hoverRef.current.active && lockedPosRef.current) {
      const dx = clientX - lockedPosRef.current.x;
      const dy = clientY - lockedPosRef.current.y;
      if (Math.hypot(dx, dy) > RELEASE_DISTANCE_PX) {
        hoverRef.current.active = false;
        lockedPosRef.current = null;
      }
    }

    // Trigger spread when pointer hovers/settles over the lower particle stream band
    const isOverStreamBand = pointerTopFraction >= streamTopFraction - 0.03;
    clearSettleTimer();
    if (!hoverRef.current.active && isOverStreamBand) {
      settleTimerRef.current = window.setTimeout(() => {
        lockedPosRef.current = { x: clientX, y: clientY };
        hoverRef.current.x = nx;
        hoverRef.current.y = ny;
        hoverRef.current.active = true;
      }, SETTLE_DELAY_MS);
    }
  };

  const handlePointerLeave = () => {
    clearSettleTimer();
    lockedPosRef.current = null;
    hoverRef.current.active = false;
  };

  return (
    <div
      onPointerEnter={handlePointerMove}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative h-full w-full ${className}`}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{
          position: [0, 0, 7.2],
          fov: 42,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
      >
        <Suspense fallback={null}>
          <LazyParticleLogoStream hoverRef={hoverRef} streamTopFraction={streamTopFraction} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default SculptureCanvas;
