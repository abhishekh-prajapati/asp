import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';

interface VerticalBranch {
  id: string;
  name: string;
  caption: string;
  iconX: number;
  iconY: number;
  path: string;
  duration: number;
  delay: number;
}

const SOLUTION_WORDS = [
  { text: 'Your', highlight: false },
  { text: 'time-consuming', highlight: false },
  { text: 'manual', highlight: false },
  { text: 'workflows', highlight: false },
  { text: 'need', highlight: false },
  { text: 'our', highlight: false },
  { text: 'automated', highlight: true },
  { text: 'solutions.', highlight: false },
] as const;

// Compact single clean turn per branch, all 4 app icons spread wide with equal spacing (330px apart)
const VERTICAL_BRANCHES: VerticalBranch[] = [
  {
    id: 'gmail',
    name: 'Gmail',
    caption: 'Auto-triage & replies',
    iconX: 105,
    iconY: 295,
    path: 'M 567 0 L 567 111 Q 567 135 543 135 L 129 135 Q 105 135 105 159 L 105 256',
    duration: 2.5,
    delay: 0,
  },
  {
    id: 'calendar',
    name: 'Calendar',
    caption: 'Smart scheduling',
    iconX: 435,
    iconY: 295,
    path: 'M 589 0 L 589 156 Q 589 180 565 180 L 459 180 Q 435 180 435 204 L 435 256',
    duration: 2.1,
    delay: 0.5,
  },
  {
    id: 'sheets',
    name: 'Sheets',
    caption: 'Live data sync',
    iconX: 765,
    iconY: 295,
    path: 'M 611 0 L 611 156 Q 611 180 635 180 L 741 180 Q 765 180 765 204 L 765 256',
    duration: 2.3,
    delay: 0.95,
  },
  {
    id: 'slack',
    name: 'Slack',
    caption: 'Instant alerts',
    iconX: 1095,
    iconY: 295,
    path: 'M 633 0 L 633 111 Q 633 135 657 135 L 1071 135 Q 1095 135 1095 159 L 1095 256',
    duration: 2.6,
    delay: 0.25,
  },
];

function ScrollRevealWord({
  text,
  highlight,
  index,
  total,
  progress,
}: {
  text: string;
  highlight: boolean;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const step = 0.78 / total;
  const start = 0.08 + index * step;
  const end = start + step * 1.1;

  const color = useTransform(
    progress,
    [start, end],
    ['#c4c4c4', highlight ? '#005ecd' : '#0f0f0f']
  );

  return (
    <motion.span style={{ color }} className="inline-block">
      {text}
    </motion.span>
  );
}

function AppIcon({ id }: { id: string }) {
  switch (id) {
    case 'gmail':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" aria-hidden="true">
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="#EA4335" strokeWidth="1.9" />
          <path d="M3.5 6.5L12 13L20.5 6.5" stroke="#EA4335" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'calendar':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" stroke="#4285F4" strokeWidth="1.9" />
          <path d="M3 9.5H21" stroke="#4285F4" strokeWidth="1.9" />
          <path d="M8 2.5V6M16 2.5V6" stroke="#4285F4" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="12" cy="14.5" r="1.6" fill="#4285F4" />
        </svg>
      );
    case 'sheets':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" stroke="#0F9D58" strokeWidth="1.9" />
          <path d="M3.5 9.5H20.5M3.5 14.5H20.5M10 9.5V20.5" stroke="#0F9D58" strokeWidth="1.7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" aria-hidden="true">
          <path d="M6 15a2 2 0 1 1-2-2h2v2Zm1 0a2 2 0 1 1 4 0v5a2 2 0 1 1-4 0v-5Z" fill="#E01E5A" />
          <path d="M9 6a2 2 0 1 1 2-2v2H9Zm0 1a2 2 0 1 1 0 4H4a2 2 0 1 1 0-4h5Z" fill="#36C5F0" />
          <path d="M18 9a2 2 0 1 1 2 2h-2V9Zm-1 0a2 2 0 1 1-4 0V4a2 2 0 1 1 4 0v5Z" fill="#2EB67D" />
          <path d="M15 18a2 2 0 1 1-2 2v-2h2Zm0-1a2 2 0 1 1 0-4h5a2 2 0 1 1 0 4h-5Z" fill="#ECB22E" />
        </svg>
      );
  }
}

export function VerticalFlowSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const revealTrackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: revealTrackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.35,
  });

  const subcopyOpacity = useTransform(smoothProgress, [0.78, 0.95], [0, 1]);
  const subcopyY = useTransform(smoothProgress, [0.78, 0.95], [14, 0]);

  return (
    <section
      id="services"
      aria-label="Our Solution and Automation Flow"
      className="relative w-full bg-[var(--color-surface)] pb-10 sm:pb-14 lg:pb-16"
    >
      {/* Sticky Scroll-Pinned Text-by-Text Reveal Stage */}
      <div ref={revealTrackRef} className="relative h-[165vh] w-full">
        <div className="sticky top-[80px] flex h-[calc(100vh-80px)] w-full flex-col items-center justify-center px-6 text-center sm:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="flex flex-wrap items-center justify-center gap-x-[0.28em] gap-y-2 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.8vw,4.5rem)] leading-[1.1] font-medium tracking-[-0.03em]">
              {SOLUTION_WORDS.map((word, idx) => (
                <ScrollRevealWord
                  key={`${word.text}-${idx}`}
                  text={word.text}
                  highlight={word.highlight}
                  index={idx}
                  total={SOLUTION_WORDS.length}
                  progress={smoothProgress}
                />
              ))}
            </h2>

            <motion.p
              style={{ opacity: subcopyOpacity, y: subcopyY }}
              className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#737373] sm:text-base"
            >
              We connect your existing tools and engineer custom software that
              turns repetitive daily operations into fast, reliable systems.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Compact Top-to-Down Connected Automation Flow pulled close beneath the tagline */}
      <div className="relative z-10 mx-auto -mt-[22vh] w-full max-w-[1480px] overflow-x-clip px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-[1200/385] w-full max-w-[1260px]"
        >
          <svg
            viewBox="0 0 1200 385"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="vertical-origin-fade"
                x1="0"
                y1="0"
                x2="0"
                y2="85"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="black" />
                <stop offset="100%" stopColor="white" />
              </linearGradient>
              <mask
                id="vertical-flow-mask"
                maskUnits="userSpaceOnUse"
                x="-100"
                y="0"
                width="1400"
                height="420"
              >
                <rect x="-100" y="0" width="1400" height="85" fill="url(#vertical-origin-fade)" />
                <rect x="-100" y="85" width="1400" height="335" fill="white" />
              </mask>
            </defs>

            <g mask="url(#vertical-flow-mask)">
              {VERTICAL_BRANCHES.map((branch) => {
                const isHighlighted = activeId === branch.id;
                const isDimmed = activeId !== null && !isHighlighted;

                return (
                  <g key={branch.id}>
                    <path
                      d={branch.path}
                      stroke="#60a5fa"
                      strokeOpacity={isHighlighted ? 0.75 : isDimmed ? 0.14 : 0.35}
                      strokeWidth={isHighlighted ? 2.6 : 2.1}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-all duration-300"
                    />

                    <path
                      d={branch.path}
                      stroke="#3b82f6"
                      strokeOpacity={isHighlighted ? 0.95 : isDimmed ? 0.14 : 0.72}
                      strokeWidth={isHighlighted ? 2.6 : 2.0}
                      strokeDasharray="28 520"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <animate
                        attributeName="stroke-dashoffset"
                        from="548"
                        to="0"
                        dur={`${branch.duration}s`}
                        begin={`${branch.delay}s`}
                        repeatCount="indefinite"
                      />
                    </path>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Bottom Equally Spaced App Icon Nodes */}
          {VERTICAL_BRANCHES.map((branch) => {
            const isHighlighted = activeId === branch.id;
            const leftPct = `${(branch.iconX / 1200) * 100}%`;
            const topPct = `${(branch.iconY / 385) * 100}%`;

            return (
              <div
                key={branch.id}
                style={{ left: leftPct, top: topPct }}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              >
                <button
                  type="button"
                  title={`${branch.name} — ${branch.caption}`}
                  aria-label={branch.name}
                  onMouseEnter={() => setActiveId(branch.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(branch.id)}
                  onBlur={() => setActiveId(null)}
                  className={`relative z-10 flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl border bg-white transition-all duration-200 sm:h-16 sm:w-16 lg:h-20 lg:w-20 ${
                    isHighlighted
                      ? 'scale-105 border-[#60a5fa] shadow-[0_10px_28px_rgba(96,165,250,0.22)]'
                      : 'border-[#60a5fa]/30 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:border-[#60a5fa]/70'
                  }`}
                >
                  <AppIcon id={branch.id} />
                </button>
                <span
                  className={`mt-2.5 hidden font-mono text-[11px] tracking-[0.06em] uppercase transition-opacity duration-200 sm:block ${
                    isHighlighted ? 'text-[#14356a] opacity-100' : 'text-[#737373] opacity-70'
                  }`}
                >
                  {branch.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
