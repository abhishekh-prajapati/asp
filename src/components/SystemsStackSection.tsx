import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  OperationsDashboardMockup,
  PipelineCrmMockup,
  WorkflowWhiteboardMockup,
} from './SystemMockups';

const SYSTEMS = [
  {
    id: 'operations',
    label: 'Operations Hub',
    Component: OperationsDashboardMockup,
  },
  {
    id: 'whiteboard',
    label: 'Workflow Whiteboard',
    Component: WorkflowWhiteboardMockup,
  },
  {
    id: 'pipeline',
    label: 'CRM & Billing',
    Component: PipelineCrmMockup,
  },
] as const;

const CYCLE_MS = 4500;

export function SystemsStackSection() {
  // Monotonic step counter ensures every incoming card always rises from the bottom
  // while the previous front card smoothly recedes behind it.
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setStep((prev) => prev + 1);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  // Build the 3 visible stack layers from back -> front
  const visibleLayers = [step - 2, step - 1, step].map((instanceStep) => {
    const sysIndex =
      ((instanceStep % SYSTEMS.length) + SYSTEMS.length) % SYSTEMS.length;
    const depth = step - instanceStep; // 0 = front, 1 = behind #1, 2 = behind #2
    return {
      instanceStep,
      depth,
      system: SYSTEMS[sysIndex],
    };
  });

  return (
    <section
      id="tech"
      aria-label="Let Our Systems Do the Manual Work"
      className="relative w-full bg-[var(--color-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Top Section Heading & Description */}
        <div className="mx-auto mb-10 max-w-4xl text-center sm:mb-12">
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,4.4vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#0f0f0f]"
          >
            Let Our <span className="text-[var(--color-accent)]">Systems</span>{' '}
            Do the
            <br />
            Manual Work
          </motion.h2>
          <motion.p
            initial={{ y: 14, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#737373] sm:text-base"
          >
            Practical software and automation that remove repetitive manual work
            for small businesses.
          </motion.p>
        </div>

        {/* Sky & Floating Stacking Systems Showcase Card */}
        <motion.div
          initial={{ y: 28, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[1320px] overflow-hidden rounded-[28px] bg-[#1470e4] shadow-[0_30px_80px_rgba(20,53,106,0.18)] sm:rounded-[34px]"
        >
          {/* Blue Sky & Clouds Backdrop */}
          <img
            src="/sky-bg.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center brightness-[1.04] contrast-[1.08] saturate-[1.08]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11, 95, 214, 0.28) 0%, rgba(25, 118, 232, 0.08) 45%, rgba(36, 136, 240, 0) 100%)',
            }}
          />

          {/* Inner Content */}
          <div className="relative z-10 flex flex-col items-center px-5 pt-12 sm:px-10 sm:pt-16 lg:px-16 lg:pt-20">
            {/* Heading + White Pill CTA */}
            <div className="mx-auto max-w-3xl text-center">
              <h3 className="font-[family-name:var(--font-display)] text-2xl leading-[1.2] tracking-[-0.025em] sm:text-4xl lg:text-[44px]">
                <span className="ocean-tide-text block font-semibold">
                  Breathe Easy, We&apos;ve Got the Busywork
                </span>
                <span className="ocean-tide-text block font-medium">
                  Your Business Keeps Running
                </span>
              </h3>

              <div className="mt-7 flex justify-center">
                <a
                  href="#build"
                  className="group inline-flex h-[46px] items-center gap-2.5 rounded-full bg-white px-7 font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.06em] text-[#0f172a] uppercase shadow-[0_12px_30px_rgba(15,23,42,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f8fafc] active:scale-[0.98]"
                >
                  <span>START FREE TODAY</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* Perspective-Tilted Stacking Deck (incoming rises from bottom, current recedes behind) */}
            <div
              className="relative mt-16 w-full max-w-[1040px] pl-4 pr-0 sm:mt-20 sm:pl-12 lg:pl-16"
              style={{ perspective: '1600px' }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div
                className="relative h-[430px] w-full sm:h-[455px]"
                style={{
                  transform: isMobile
                    ? 'rotateX(1.5deg) skewX(1deg)'
                    : 'rotateX(2.5deg) skewX(2.5deg)',
                  transformOrigin: 'bottom center',
                }}
              >
                <AnimatePresence initial={false}>
                  {visibleLayers.map(({ instanceStep, depth, system }) => {
                    const { Component } = system;
                    const isFront = depth === 0;
                    const targetY = isMobile
                      ? depth === 0
                        ? 0
                        : depth === 1
                          ? -22
                          : -42
                      : depth === 0
                        ? 0
                        : depth === 1
                          ? -26
                          : -50;
                    const targetX = isMobile
                      ? depth === 0
                        ? 0
                        : depth === 1
                          ? -14
                          : -26
                      : depth === 0
                        ? 0
                        : depth === 1
                          ? -44
                          : -82;
                    const targetScale = isMobile
                      ? depth === 0
                        ? 1
                        : depth === 1
                          ? 0.94
                          : 0.88
                      : depth === 0
                        ? 1
                        : depth === 1
                          ? 0.95
                          : 0.9;
                    const veilOpacity =
                      depth === 0 ? 0 : depth === 1 ? 0.28 : 0.52;
                    const zIndex = depth === 0 ? 30 : depth === 1 ? 20 : 10;

                    return (
                      <motion.div
                        key={instanceStep}
                        initial={{
                          y: 470,
                          x: isMobile ? 8 : 16,
                          scale: 0.99,
                          opacity: 1,
                        }}
                        animate={{
                          y: targetY,
                          x: targetX,
                          scale: targetScale,
                          opacity: 1,
                        }}
                        exit={{
                          y: isMobile ? -60 : -72,
                          x: isMobile ? -36 : -112,
                          scale: isMobile ? 0.82 : 0.85,
                          opacity: 0,
                          zIndex: 5,
                        }}
                        transition={{
                          duration: 0.85,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          zIndex,
                          transformOrigin: 'top center',
                        }}
                        className={`absolute top-0 right-0 -bottom-44 left-0 overflow-hidden rounded-t-[22px] border border-white/90 bg-[#fbfcfe] shadow-[0_20px_60px_rgba(10,35,85,0.26)] sm:rounded-t-[24px] ${
                          isFront ? 'pointer-events-auto' : 'pointer-events-none'
                        }`}
                      >
                        <Component />
                        {/* Soft solid-card veil for receding layers so back cards never bleed text through front cards */}
                        <motion.div
                          aria-hidden="true"
                          initial={false}
                          animate={{ opacity: veilOpacity }}
                          transition={{
                            duration: 0.75,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="pointer-events-none absolute inset-0 bg-[#dcebff]"
                        />
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
