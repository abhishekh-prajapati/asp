import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { Check } from 'lucide-react';

interface ProcessStep {
  number: string;
  title: string;
  sentence: string;
  /** Position on desktop 1280x560 canvas (in %) */
  xPercent: number;
  yPercent: number;
  /** Exact pathLength fraction (0..1) where the rising curve touches this node */
  threshold: number;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '1',
    title: 'Understand Your Challenges',
    sentence:
      'We learn your daily workflow and pinpoint exactly what slows your team down.',
    xPercent: 6.82, // 90 / 1320 (line start)
    yPercent: 74.11, // 415 / 560
    threshold: 0.01,
  },
  {
    number: '2',
    title: 'Present a Clear Plan',
    sentence:
      'We map out the exact system architecture, timeline, and expected results.',
    xPercent: 31.06, // 410 / 1320
    yPercent: 57.14, // 320 / 560
    threshold: 0.333,
  },
  {
    number: '3',
    title: 'Build & Refine',
    sentence:
      'We engineer your software and fine-tune every automation alongside your team.',
    xPercent: 55.3, // 730 / 1320
    yPercent: 39.29, // 220 / 560
    threshold: 0.667,
  },
  {
    number: '4',
    title: 'Launch & Support',
    sentence:
      'We go live smoothly and keep every workflow monitored and running reliably.',
    xPercent: 79.55, // 1050 / 1320 (line end, leaves clean room for right-hand text)
    yPercent: 19.64, // 110 / 560
    threshold: 0.99,
  },
];

// Organic rising wave starting directly at Node 1 (90,415) and ending directly at Node 4 (1050,110)
// viewBox="0 0 1320 560"
const RISING_TIMELINE_PATH =
  'M 90 415 C 205 415, 255 280, 410 320 C 540 348, 590 182, 730 220 C 858 252, 920 110, 1050 110';

function CheckpointDot({ reached }: { reached: MotionValue<number> }) {
  const checkScale = useTransform(reached, [0, 1], [0.5, 1]);
  const haloScale = useTransform(reached, [0, 1], [0.75, 1.48]);
  const haloOpacity = useTransform(reached, [0, 0.5, 1], [0, 0.3, 0.15]);

  return (
    <div className="relative z-20 flex h-15 w-15 shrink-0 items-center justify-center">
      <motion.span
        aria-hidden="true"
        style={{ scale: haloScale, opacity: haloOpacity }}
        className="pointer-events-none absolute inset-0 rounded-full bg-[var(--color-accent)]"
      />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#cbd5e1] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.09)]">
        <span className="h-3 w-3 rounded-full bg-[#cbd5e1]" />
        <motion.span
          style={{ opacity: reached }}
          className="absolute inset-[-2px] flex items-center justify-center rounded-full bg-[var(--color-accent)] text-white shadow-[0_10px_28px_rgba(0,94,205,0.38)]"
        >
          <motion.span
            style={{ scale: checkScale }}
            className="flex items-center justify-center"
          >
            <Check className="h-5 w-5" strokeWidth={2.9} />
          </motion.span>
        </motion.span>
      </span>
    </div>
  );
}

function DesktopRisingStep({
  step,
  lineProgress,
}: {
  step: ProcessStep;
  lineProgress: MotionValue<number>;
}) {
  const start = step.threshold <= 0.02 ? 0 : Math.max(0, step.threshold - 0.01);
  const end = Math.min(1, step.threshold + 0.012);

  const reached = useTransform(lineProgress, [start, end], [0, 1]);
  const textOpacity = useTransform(reached, [0, 1], [0.32, 1]);
  const textY = useTransform(reached, [0, 1], [8, 0]);
  const numOpacity = useTransform(reached, [0, 1], [0.035, 0.075]);

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `${step.xPercent}%`,
        top: `${step.yPercent}%`,
      }}
    >
      {/* Circular Tick-Mark Checkpoint Node on the Curve */}
      <CheckpointDot reached={reached} />

      {/* Left-Aligned Title, Short Sentence & Giant Faint Watermark Number Below */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="absolute top-full left-0 mt-6 w-[255px] text-left lg:w-[295px]"
      >
        {/* Giant subtle watermark number behind text */}
        <motion.span
          aria-hidden="true"
          style={{ opacity: numOpacity }}
          className="pointer-events-none absolute -top-12 right-0 z-0 font-[family-name:var(--font-display)] text-[148px] leading-none font-bold tracking-[-0.04em] text-[#0f172a] select-none lg:text-[176px]"
        >
          {step.number}
        </motion.span>

        <div className="relative z-10">
          <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.02em] text-[#0f0f0f] lg:text-[22px]">
            {step.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#6b7280] lg:text-[15.5px]">
            {step.sentence}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function MobileRisingStep({
  step,
  lineProgress,
}: {
  step: ProcessStep;
  lineProgress: MotionValue<number>;
}) {
  const start = step.threshold <= 0.02 ? 0 : Math.max(0, step.threshold - 0.015);
  const end = Math.min(1, step.threshold + 0.015);
  const reached = useTransform(lineProgress, [start, end], [0, 1]);
  const textOpacity = useTransform(reached, [0, 1], [0.38, 1]);

  return (
    <li className="relative flex items-start gap-5">
      <CheckpointDot reached={reached} />
      <motion.div
        style={{ opacity: textOpacity }}
        className="relative flex-1 pt-1 text-left"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 right-2 font-[family-name:var(--font-display)] text-[84px] leading-none font-bold text-[#0f172a]/[0.055] select-none"
        >
          {step.number}
        </span>
        <h3 className="relative z-10 font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.02em] text-[#0f0f0f]">
          {step.title}
        </h3>
        <p className="relative z-10 mt-1.5 max-w-[300px] text-sm leading-relaxed text-[#6b7280]">
          {step.sentence}
        </p>
      </motion.div>
    </li>
  );
}

export function ProcessSection() {
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: scrollWrapperRef,
    offset: ['start start', 'end end'],
  });

  const rawLineProgress = useTransform(scrollYProgress, [0.05, 0.93], [0, 1]);
  const lineProgress = useSpring(rawLineProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });
  const activeStrokeOpacity = useTransform(lineProgress, [0, 0.015], [0, 1]);

  return (
    <section
      id="services"
      aria-label="How We Build Your Automated Systems"
      className="relative w-full overflow-x-clip bg-[var(--color-surface)]"
    >
      {/* Scroll runway for sticky rising timeline progression */}
      <div ref={scrollWrapperRef} className="relative h-[230vh]">
        <div className="sticky top-0 flex min-h-screen w-full items-center py-16">
          <div className="relative mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-10">
            {/* Centered Section Header */}
            <div className="mx-auto max-w-4xl text-center">
              <motion.h2
                initial={{ y: 22, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,4.4vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#0f0f0f]"
              >
                Simple Steps to Say{' '}
                <span className="text-[var(--color-accent)]">Goodbye</span> to
                Manual Work
              </motion.h2>
            </div>

            {/* Desktop Rising Timeline Stage */}
            <div className="relative mt-6 hidden aspect-[1320/560] w-full md:block">
              {/* Rising Curved Timeline SVG */}
              <svg
                viewBox="0 0 1320 560"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {/* Muted Base Track */}
                <path
                  d={RISING_TIMELINE_PATH}
                  stroke="rgba(15, 23, 42, 0.1)"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />

                {/* Scroll-Drawn Blue Rising Curve */}
                <motion.path
                  d={RISING_TIMELINE_PATH}
                  stroke="#005ecd"
                  strokeWidth="4.8"
                  strokeLinecap="round"
                  style={{
                    pathLength: lineProgress,
                    strokeOpacity: activeStrokeOpacity,
                  }}
                />
              </svg>

              {/* 4 Rising Milestone Nodes */}
              {PROCESS_STEPS.map((step) => (
                <DesktopRisingStep
                  key={step.number}
                  step={step}
                  lineProgress={lineProgress}
                />
              ))}
            </div>

            {/* Mobile Layout */}
            <div className="md:hidden">
              <div className="relative mt-12">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-6 bottom-10 left-[26px] w-[2px] -translate-x-1/2 bg-black/10"
                />
                <motion.div
                  aria-hidden="true"
                  style={{ scaleY: lineProgress, transformOrigin: 'top center' }}
                  className="pointer-events-none absolute top-6 bottom-10 left-[26px] z-10 w-[2.5px] -translate-x-1/2 bg-[var(--color-accent)]"
                />
                <ol className="relative space-y-10">
                  {PROCESS_STEPS.map((step) => (
                    <MobileRisingStep
                      key={step.number}
                      step={step}
                      lineProgress={lineProgress}
                    />
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
