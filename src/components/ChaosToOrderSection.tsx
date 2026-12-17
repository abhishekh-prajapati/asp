import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface ProblemCard {
  id: string;
  title: string;
  videoUrl: string;
}

// 6 local royalty-free Mixkit clips (stored in public/videos/) repeated around the 12-card 3D ring
const BASE_CARDS: ProblemCard[] = [
  {
    id: 'email',
    title: 'Manual Email Triage',
    videoUrl: '/videos/email.mp4',
  },
  {
    id: 'calendar',
    title: 'Scheduling Bottlenecks',
    videoUrl: '/videos/calendar.mp4',
  },
  {
    id: 'sheets',
    title: 'Copy-Pasting Spreadsheets',
    videoUrl: '/videos/sheets.mp4',
  },
  {
    id: 'slack',
    title: 'Missed Team Follow-ups',
    videoUrl: '/videos/slack.mp4',
  },
  {
    id: 'silos',
    title: 'Scattered Tools & Silos',
    videoUrl: '/videos/silos.mp4',
  },
  {
    id: 'context',
    title: 'Constant Context Switching',
    videoUrl: '/videos/context.mp4',
  },
];

const RING_CARDS = [...BASE_CARDS, ...BASE_CARDS];
const TOTAL_CARDS = RING_CARDS.length; // 12 cards (30 deg each)
const ANGLE_STEP = 360 / TOTAL_CARDS;
const BASE_SPEED_DEG_PER_SEC = 8.5;
const DEG_TO_RAD = Math.PI / 180;

interface RingMetrics {
  radius: number;
  zOffset: number;
  perspective: number;
}

function getRingMetrics(vw: number): RingMetrics {
  if (vw < 640) {
    // Compact cylinder radius so the 3D ring fits cleanly inside mobile viewports without clipping sides
    const radius = Math.max(255, Math.min(330, Math.round(vw * 0.76)));
    return {
      radius,
      zOffset: -Math.round(radius * 1.05),
      perspective: 1150,
    };
  }
  if (vw < 1024) {
    const radius = Math.max(420, Math.min(560, Math.round(vw * 0.6)));
    return {
      radius,
      zOffset: -Math.round(radius * 0.68),
      perspective: 1380,
    };
  }
  return {
    radius: 720,
    zOffset: -380,
    perspective: 1550,
  };
}

export function ChaosToOrderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const hoveredRef = useRef(false);
  const inViewRef = useRef(true);
  const [metrics, setMetrics] = useState<RingMetrics>(() =>
    typeof window !== 'undefined' ? getRingMetrics(window.innerWidth) : getRingMetrics(1280)
  );
  const metricsRef = useRef<RingMetrics>(metrics);

  useEffect(() => {
    const handleResize = () => {
      const next = getRingMetrics(window.innerWidth);
      metricsRef.current = next;
      setMetrics(next);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const ringEl = ringRef.current;
    if (!section || !ringEl) return;

    // Track last applied discrete values so we never trigger unnecessary DOM/layer-tree mutations
    const lastZIndex = new Int16Array(TOTAL_CARDS).fill(-1);
    const lastInteractive = new Int8Array(TOTAL_CARDS).fill(-1);

    let angle = 0;
    let currentSpeed = BASE_SPEED_DEG_PER_SEC;
    let lastTime = performance.now();
    let rafId = 0;

    // Ensure all videos start playing muted when ready
    const playAllVisible = () => {
      for (let i = 0; i < TOTAL_CARDS; i++) {
        const vid = videoRefs.current[i];
        if (!vid) continue;
        vid.muted = true;
        if (vid.paused) {
          vid.play().catch(() => {});
        }
      }
    };

    const pauseAllVideos = () => {
      for (let i = 0; i < TOTAL_CARDS; i++) {
        const vid = videoRefs.current[i];
        if (vid && !vid.paused) {
          vid.pause();
        }
      }
    };

    const applyFrame = (rot: number) => {
      const { zOffset } = metricsRef.current;
      ringEl.style.transform = `translate3d(0, 10px, ${zOffset}px) rotateX(-6deg) rotateY(${rot.toFixed(3)}deg)`;

      for (let i = 0; i < TOTAL_CARDS; i++) {
        const cardEl = cardRefs.current[i];
        if (!cardEl) continue;

        const rad = (i * ANGLE_STEP + rot) * DEG_TO_RAD;
        // +1 at front center, 0 at sides, -1 at far back
        const depth = Math.cos(rad);
        const normalized = (depth + 1) * 0.5; // 0 (back) -> 1 (front)

        // Continuous smooth curve (no sharp piecewise kinks) for silky fade around the edges
        const opacity = 0.12 + 0.88 * Math.pow(normalized, 1.75);
        cardEl.style.opacity = opacity.toFixed(3);

        // Coarse z-index buckets (0..24) updated ONLY when a card actually crosses a depth tier
        const zBucket = Math.round(normalized * 24);
        if (lastZIndex[i] !== zBucket) {
          lastZIndex[i] = zBucket;
          cardEl.style.zIndex = String(zBucket);
        }

        // Toggle pointer-events only when crossing the front/back threshold
        const isInteractive = depth > 0.18 ? 1 : 0;
        if (lastInteractive[i] !== isInteractive) {
          lastInteractive[i] = isInteractive;
          cardEl.style.pointerEvents = isInteractive ? 'auto' : 'none';
        }
      }
    };

    // Initial paint
    applyFrame(angle);

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (inViewRef.current) {
        // Exponential velocity damping for buttery smooth hover slow-down & resume
        const targetSpeed = hoveredRef.current ? 0 : BASE_SPEED_DEG_PER_SEC;
        const damping = 1 - Math.exp(-6.5 * dt);
        currentSpeed += (targetSpeed - currentSpeed) * damping;

        if (Math.abs(currentSpeed) > 0.01) {
          angle += currentSpeed * dt;
          applyFrame(angle);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    // Pause video decoding & RAF updates when scrolled far off-screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          lastTime = performance.now();
          playAllVisible();
        } else {
          pauseAllVideos();
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(section);

    playAllVisible();
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="The Problem with Manual Work"
      className="relative flex w-full flex-col items-center justify-center overflow-x-clip bg-[var(--color-surface)] pt-20 pb-24 sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-36"
    >
      {/* Section Header */}
      <div className="relative z-10 mx-auto mb-10 max-w-4xl px-6 text-center sm:mb-14 lg:mb-16">
        <motion.h2
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,4.4vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#0f0f0f]"
        >
          Too much manual work{' '}
          <span className="text-[var(--color-accent)]">slows</span> you down.
        </motion.h2>
        <motion.p
          initial={{ y: 16, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#737373] sm:text-base"
        >
          Repetitive tasks, human errors, and disconnected tools quietly drain
          hours from your team every single day.
        </motion.p>
      </div>

      {/* 360° 3D Cylindrical Video Ring */}
      <div
        className="relative flex h-[270px] w-full items-center justify-center overflow-x-clip overflow-y-visible sm:h-[380px] lg:h-[440px]"
        style={{
          perspective: `${metrics.perspective}px`,
          perspectiveOrigin: '50% 48%',
        }}
      >
        {/* Soft left/right fade masks so cards never look harshly cut off at viewport edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-10 left-0 z-40 w-8 bg-gradient-to-r from-[var(--color-surface)] via-[var(--color-surface)]/75 to-transparent sm:w-20 lg:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-10 right-0 z-40 w-8 bg-gradient-to-l from-[var(--color-surface)] via-[var(--color-surface)]/75 to-transparent sm:w-20 lg:w-28"
        />

        <div
          ref={ringRef}
          className="relative h-0 w-0 will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          {RING_CARDS.map((card, index) => {
            const baseAngle = index * ANGLE_STEP;
            return (
              <article
                key={`${card.id}-${index}`}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                onMouseEnter={() => {
                  hoveredRef.current = true;
                }}
                onMouseLeave={() => {
                  hoveredRef.current = false;
                }}
                style={{
                  transform: `translate3d(-50%, -50%, 0) rotateY(${baseAngle}deg) translateZ(${metrics.radius}px)`,
                  backfaceVisibility: 'visible',
                  willChange: 'opacity',
                }}
                className="group absolute top-0 left-0 h-[116px] w-[166px] cursor-pointer overflow-hidden rounded-2xl border border-black/10 bg-[#11151d] shadow-[0_16px_40px_rgba(15,15,15,0.14)] contain-[layout_style_paint] sm:h-[180px] sm:w-[270px] sm:rounded-3xl lg:h-[200px] lg:w-[310px]"
              >
                <video
                  ref={(el) => {
                    videoRefs.current[index] = el;
                  }}
                  src={card.videoUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="h-full w-full object-cover"
                />

                {/* Shaded dark gradient scrim (replaces heavy per-frame CSS video filters) */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/35 transition-opacity duration-300 group-hover:opacity-75" />

                {/* Clean Bottom Title */}
                <div className="pointer-events-none absolute right-3.5 bottom-3 left-3.5 sm:right-6 sm:bottom-5 sm:left-6">
                  <h3 className="font-[family-name:var(--font-display)] text-xs leading-snug font-medium tracking-[-0.02em] text-white sm:text-lg">
                    {card.title}
                  </h3>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
