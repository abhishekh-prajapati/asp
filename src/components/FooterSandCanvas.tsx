import { useEffect, useRef, type RefObject } from 'react';

interface SandGrain {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  colorIndex: number;
  alpha: number;
  /** True for permanent resting sand bed; false for click-dropped grains */
  isBase: boolean;
  floorY: number;
  homeX: number;
  bornAt: number;
  windSeed: number;
}

// Soft cohesive ASPORD sand palette (lighter & refined so text in front stays crystal-clear)
const SAND_COLORS = [
  'rgba(20, 53, 106, 0.36)',
  'rgba(0, 94, 205, 0.34)',
  'rgba(29, 99, 245, 0.30)',
  'rgba(59, 130, 246, 0.28)',
  'rgba(147, 197, 253, 0.42)',
];

const BASE_GRAIN_COUNT = 14000;
const DROP_BURST_COUNT = 280;
const MAX_DROPPED_GRAINS = 3200;
const WIND_START_MS = 60_000; // 1 minute before wind sweeps dropped sand away
const WIND_FADE_MS = 2_800;

function duneHeightAt(x: number, width: number, height: number): number {
  const nx = x / Math.max(width, 1);
  const baseHalf = height * 0.52;
  const wave =
    Math.sin(nx * Math.PI * 2.1 + 0.35) * (height * 0.035) +
    Math.sin(nx * Math.PI * 4.8 + 1.1) * (height * 0.015);
  return Math.max(height * 0.45, Math.min(height * 0.57, baseHalf + wave));
}

export function FooterSandCanvas({
  footerRef,
}: {
  footerRef: RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const canvas = canvasRef.current;
    if (!footer || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let inView = false;
    let rafId = 0;
    let lastTime = performance.now();

    const grains: SandGrain[] = [];

    const mouse = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const seedBaseSand = () => {
      for (let i = grains.length - 1; i >= 0; i--) {
        if (grains[i].isBase) {
          grains.splice(i, 1);
        } else {
          grains[i].floorY = Math.min(grains[i].floorY, height - 2);
        }
      }

      // Stratified jittered grid packing across the lower half of the footer for dense, gap-free sand
      const areaHeight = Math.max(1, height * 0.58);
      const cellArea = (width * areaHeight) / BASE_GRAIN_COUNT;
      const step = Math.max(1.85, Math.sqrt(cellArea));
      const cols = Math.ceil(width / step);
      const rows = Math.ceil(areaHeight / step);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = (c + Math.random()) * step;
          if (x > width) continue;
          const duneH = duneHeightAt(x, width, height);
          const offsetFromBottom = (r + Math.random()) * step;
          if (offsetFromBottom > duneH) continue;

          const y = height - 1 - offsetFromBottom;
          // Soft organic feathering right along the top crest of the sand dune
          const topRatio = offsetFromBottom / duneH;
          if (topRatio > 0.93 && Math.random() < (topRatio - 0.93) * 10) continue;

          grains.push({
            x,
            y,
            vx: 0,
            vy: 0,
            size: 1.85 + Math.random() * 1.15,
            colorIndex: Math.floor(Math.random() * SAND_COLORS.length),
            alpha: 1,
            isBase: true,
            floorY: y,
            homeX: x,
            bornAt: 0,
            windSeed: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    const resize = () => {
      const rect = footer.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedBaseSand();
    };

    const spawnDroppedBurst = (clickX: number, clickY: number) => {
      const now = performance.now();
      let droppedCount = 0;
      for (let i = 0; i < grains.length; i++) {
        if (!grains[i].isBase) droppedCount++;
      }

      if (droppedCount + DROP_BURST_COUNT > MAX_DROPPED_GRAINS) {
        let toTrim = droppedCount + DROP_BURST_COUNT - MAX_DROPPED_GRAINS;
        for (let i = 0; i < grains.length && toTrim > 0; i++) {
          if (!grains[i].isBase && now - grains[i].bornAt < WIND_START_MS) {
            grains[i].bornAt = now - WIND_START_MS;
            toTrim--;
          }
        }
      }

      for (let i = 0; i < DROP_BURST_COUNT; i++) {
        const sx = Math.max(3, Math.min(width - 3, clickX + (Math.random() - 0.5) * 44));
        const sy = Math.max(3, Math.min(height - 8, clickY + (Math.random() - 0.5) * 26));
        const maxDune = duneHeightAt(sx, width, height);
        const settleY = height - 2 - Math.random() * maxDune;

        grains.push({
          x: sx,
          y: sy,
          vx: (Math.random() - 0.5) * 75,
          vy: -30 + Math.random() * 65,
          size: 1.55 + Math.random() * 1.15,
          colorIndex: Math.floor(Math.random() * SAND_COLORS.length),
          alpha: 1,
          isBase: false,
          floorY: settleY,
          homeX: sx,
          bornAt: now,
          windSeed: Math.random() * Math.PI * 2,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = footer.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (mouse.active) {
        mouse.vx = (nx - mouse.x) * 1.15;
        mouse.vy = (ny - mouse.y) * 1.15;
      }
      mouse.x = nx;
      mouse.y = ny;
      mouse.active = true;
    };

    const onPointerLeave = () => {
      mouse.active = false;
      mouse.vx = 0;
      mouse.vy = 0;
    };

    const onFooterClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('a, button, input, textarea, select, label, form')) {
        return;
      }
      const rect = footer.getBoundingClientRect();
      spawnDroppedBurst(e.clientX - rect.left, e.clientY - rect.top);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.045);
      lastTime = now;

      if (inView) {
        ctx.clearRect(0, 0, width, height);

        const brushRadius = 92;
        const brushRadiusSq = brushRadius * brushRadius;

        // First pass: update physics
        for (let i = grains.length - 1; i >= 0; i--) {
          const g = grains[i];
          const age = g.isBase ? 0 : now - g.bornAt;
          const isBlowingAway = !g.isBase && age >= WIND_START_MS;

          if (mouse.active && !isBlowingAway) {
            const dx = g.x - mouse.x;
            const dy = g.y - mouse.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < brushRadiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / brushRadius) * 17;
              const nx = dx / dist;
              const ny = dy / dist;
              g.vx += (nx * force * 24 + mouse.vx * force * 0.95) * dt * 2.2;
              g.vy += (ny * force * 24 + mouse.vy * force * 0.95 - force * 10) * dt * 2.2;
            }
          }

          if (isBlowingAway) {
            const windT = Math.min(1, (age - WIND_START_MS) / WIND_FADE_MS);
            const gust = 230 + windT * 390;
            g.vx += (gust + Math.sin(now * 0.005 + g.windSeed) * 95) * dt;
            g.vy += (-120 + Math.cos(now * 0.004 + g.windSeed) * 55) * dt;
            g.vx *= 0.985;
            g.vy *= 0.985;
            g.x += g.vx * dt;
            g.y += g.vy * dt;
            g.alpha = 1 - windT;

            if (windT >= 1 || g.x > width + 24 || g.y < -24) {
              grains.splice(i, 1);
              continue;
            }
          } else {
            const moving =
              g.y < g.floorY || Math.abs(g.vx) > 0.4 || Math.abs(g.vy) > 0.4;
            if (moving) {
              if (g.y < g.floorY) {
                g.vy += 640 * dt;
              } else if (g.y > g.floorY) {
                g.y = g.floorY;
                g.vy = 0;
                g.vx *= 0.78;
              }

              const damping = g.y >= g.floorY - 1 ? 0.85 : 0.975;
              g.vx *= damping;
              g.vy *= 0.985;

              g.x += g.vx * dt;
              g.y += g.vy * dt;

              if (g.x < 1) {
                g.x = 1;
                g.vx = Math.abs(g.vx) * 0.3;
              } else if (g.x > width - 1) {
                g.x = width - 1;
                g.vx = -Math.abs(g.vx) * 0.3;
              }

              if (g.y >= g.floorY) {
                g.y = g.floorY;
                if (g.vy > 36) {
                  g.vy = -g.vy * 0.14;
                  g.vx += (Math.random() - 0.5) * 24;
                } else {
                  g.vy = 0;
                }
              }
            } else if (g.isBase) {
              // Gently drift swept base grains back toward original balance if displaced far
              const homeDx = g.homeX - g.x;
              if (Math.abs(homeDx) > 180) {
                g.x += homeDx * dt * 0.12;
              }
            }
          }
        }

        // Second pass: ultra-fast color-batched fillRect rendering
        for (let c = 0; c < SAND_COLORS.length; c++) {
          ctx.fillStyle = SAND_COLORS[c];
          ctx.globalAlpha = 1;
          for (let i = 0; i < grains.length; i++) {
            const g = grains[i];
            if (g.colorIndex !== c) continue;
            if (g.alpha < 0.99) {
              ctx.globalAlpha = g.alpha;
              ctx.fillRect(g.x, g.y, g.size, g.size);
              ctx.globalAlpha = 1;
            } else {
              ctx.fillRect(g.x, g.y, g.size, g.size);
            }
          }
        }

        mouse.vx *= 0.75;
        mouse.vy *= 0.75;
      }

      rafId = requestAnimationFrame(tick);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(footer);
    resize();

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) lastTime = performance.now();
      },
      { rootMargin: '150px 0px' }
    );
    io.observe(footer);

    footer.addEventListener('pointermove', onPointerMove);
    footer.addEventListener('pointerleave', onPointerLeave);
    footer.addEventListener('click', onFooterClick);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();
      footer.removeEventListener('pointermove', onPointerMove);
      footer.removeEventListener('pointerleave', onPointerLeave);
      footer.removeEventListener('click', onFooterClick);
    };
  }, [footerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    />
  );
}
