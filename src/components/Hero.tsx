import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const SculptureCanvas = lazy(() => import('./sculpture/SculptureCanvas'));

const EASE = [0.22, 1, 0.36, 1] as const;
const STREAM_GAP_PX = 40;
const DEFAULT_STREAM_TOP_FRACTION = 0.56;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [streamTopFraction, setStreamTopFraction] = useState(DEFAULT_STREAM_TOP_FRACTION);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const contentEl = contentRef.current;
    if (!sectionEl || !contentEl) return;

    const updateSafeTop = () => {
      const sectionRect = sectionEl.getBoundingClientRect();
      const contentRect = contentEl.getBoundingClientRect();
      if (sectionRect.height <= 0) return;
      const contentBottom = contentRect.bottom - sectionRect.top;
      const safeTop = (contentBottom + STREAM_GAP_PX) / sectionRect.height;
      setStreamTopFraction(Math.min(Math.max(safeTop, 0.42), 0.72));
    };

    updateSafeTop();
    const observer = new ResizeObserver(updateSafeTop);
    observer.observe(sectionEl);
    observer.observe(contentEl);
    window.addEventListener('resize', updateSafeTop);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateSafeTop);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="relative flex min-h-[max(640px,calc(100svh-80px))] w-full flex-col items-center justify-between overflow-hidden bg-transparent pt-10 pb-8 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-14"
    >
      {/* Full-Hero Particle Canvas: flowing right->left stream cleanly below CTAs, spreads on hover */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Suspense fallback={null}>
          <SculptureCanvas streamTopFraction={streamTopFraction} />
        </Suspense>
      </div>

      {/* Centered Hero Tagline & Description */}
      <div
        ref={contentRef}
        className="pointer-events-none relative z-10 mx-auto w-full max-w-4xl px-6 text-center sm:px-8"
      >
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.2vw,4rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#0f0f0f]">
          <motion.span
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.04, ease: EASE }}
            className="block"
          >
            We build Software and
          </motion.span>
          <motion.span
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
            className="block text-[var(--color-accent)]"
          >
            Automation
          </motion.span>
          <motion.span
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
            className="block"
          >
            to solve your problems
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
          className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#737373] sm:text-base"
        >
          Custom web platforms, intelligent workflows, and seamless integrations
          engineered to eliminate manual bottlenecks and scale your operations.
        </motion.p>

        {/* Primary & Secondary Pill CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: EASE }}
          className="pointer-events-auto mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#build"
            className="inline-flex h-[48px] items-center justify-center rounded-full bg-[var(--color-brand)] px-7 font-[family-name:var(--font-display)] text-sm font-medium tracking-[-0.01em] text-white transition-all duration-150 hover:bg-[var(--color-brand-hover)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-brand)] active:scale-[0.98]"
          >
            Start a Project
          </a>

          <a
            href="#demo"
            className="inline-flex h-[48px] items-center justify-center rounded-full border border-black/15 bg-white/75 px-7 font-[family-name:var(--font-display)] text-sm font-medium tracking-[-0.01em] text-[#0f0f0f] backdrop-blur-sm transition-all duration-150 hover:border-black hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-black active:scale-[0.98]"
          >
            Request a Demo
          </a>
        </motion.div>
      </div>

      {/* Reserved vertical breathing zone for the lower particle stream & ASPORD wordmark */}
      <div className="pointer-events-none h-[210px] w-full shrink-0 sm:h-[250px] lg:h-[270px]" aria-hidden="true" />
    </section>
  );
}
