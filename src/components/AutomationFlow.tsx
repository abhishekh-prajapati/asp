import { useState } from 'react';
import { motion } from 'framer-motion';

interface CircuitLine {
  id: string;
  name: string;
  iconX: number;
  iconY: number;
  path: string;
  duration: number;
  delay: number;
}

// Paths drawn Left -> Right so the animated flow travels Left -> Right into the apps
const CIRCUIT_LINES: CircuitLine[] = [
  {
    id: 'gmail',
    name: 'Gmail',
    iconX: 1400,
    iconY: 46,
    path: 'M -600 307 L 845 307 Q 870 307 870 282 L 870 175 Q 870 150 895 150 L 1255 150 Q 1280 150 1280 125 L 1280 71 Q 1280 46 1305 46 L 1400 46',
    duration: 3.4,
    delay: 0,
  },
  {
    id: 'calendar',
    name: 'Calendar',
    iconX: 1340,
    iconY: 224,
    path: 'M -600 329 L 1005 329 Q 1030 329 1030 304 L 1030 249 Q 1030 224 1055 224 L 1340 224',
    duration: 3.0,
    delay: 0.7,
  },
  {
    id: 'sheets',
    name: 'Sheets',
    iconX: 1385,
    iconY: 438,
    path: 'M -600 373 L 980 373 Q 1002 373 1002 405 Q 1002 438 1024 438 L 1385 438',
    duration: 3.2,
    delay: 1.2,
  },
  {
    id: 'slack',
    name: 'Slack',
    iconX: 1245,
    iconY: 628,
    path: 'M -600 351 L 845 351 Q 870 351 870 376 L 870 515 Q 870 540 895 540 L 1180 540 Q 1205 540 1205 565 L 1205 610 Q 1205 628 1223 628 L 1245 628',
    duration: 3.6,
    delay: 0.35,
  },
];

function AppIcon({ id }: { id: string }) {
  switch (id) {
    case 'gmail':
      return (
        <svg viewBox="0 0 24 24" className="h-8 w-8 xl:h-10 xl:w-10" fill="none" aria-hidden="true">
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="#EA4335" strokeWidth="1.9" />
          <path d="M3.5 6.5L12 13L20.5 6.5" stroke="#EA4335" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'calendar':
      return (
        <svg viewBox="0 0 24 24" className="h-8 w-8 xl:h-10 xl:w-10" fill="none" aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" stroke="#4285F4" strokeWidth="1.9" />
          <path d="M3 9.5H21" stroke="#4285F4" strokeWidth="1.9" />
          <path d="M8 2.5V6M16 2.5V6" stroke="#4285F4" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="12" cy="14.5" r="1.6" fill="#4285F4" />
        </svg>
      );
    case 'sheets':
      return (
        <svg viewBox="0 0 24 24" className="h-8 w-8 xl:h-10 xl:w-10" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" stroke="#0F9D58" strokeWidth="1.9" />
          <path d="M3.5 9.5H20.5M3.5 14.5H20.5M10 9.5V20.5" stroke="#0F9D58" strokeWidth="1.7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-8 w-8 xl:h-10 xl:w-10" fill="none" aria-hidden="true">
          <path d="M6 15a2 2 0 1 1-2-2h2v2Zm1 0a2 2 0 1 1 4 0v5a2 2 0 1 1-4 0v-5Z" fill="#E01E5A" />
          <path d="M9 6a2 2 0 1 1 2-2v2H9Zm0 1a2 2 0 1 1 0 4H4a2 2 0 1 1 0-4h5Z" fill="#36C5F0" />
          <path d="M18 9a2 2 0 1 1 2 2h-2V9Zm-1 0a2 2 0 1 1-4 0V4a2 2 0 1 1 4 0v5Z" fill="#2EB67D" />
          <path d="M15 18a2 2 0 1 1-2 2v-2h2Zm0-1a2 2 0 1 1 0-4h5a2 2 0 1 1 0 4h-5Z" fill="#ECB22E" />
        </svg>
      );
  }
}

export function AutomationFlow() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none relative w-full"
    >
      <div className="relative aspect-[1480/680] w-full">
        <svg
          viewBox="0 0 1480 680"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full overflow-visible"
          aria-hidden="true"
        >
          {CIRCUIT_LINES.map((line) => {
            const isHighlighted = activeId === line.id;
            const isDimmed = activeId !== null && !isHighlighted;

            return (
              <g key={line.id}>
                {/* Base crisp orthogonal circuit track */}
                <path
                  d={line.path}
                  stroke="#60a5fa"
                  strokeOpacity={isHighlighted ? 0.7 : isDimmed ? 0.12 : 0.32}
                  strokeWidth={isHighlighted ? 2.6 : 2.1}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-all duration-300"
                />

                {/* Animated light-blue streak traveling Left -> Right */}
                <path
                  d={line.path}
                  stroke="#3b82f6"
                  strokeOpacity={isHighlighted ? 0.9 : isDimmed ? 0.12 : 0.58}
                  strokeWidth={isHighlighted ? 3.2 : 2.6}
                  strokeDasharray="76 520"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="596"
                    to="0"
                    dur={`${line.duration}s`}
                    begin={`${line.delay}s`}
                    repeatCount="indefinite"
                  />
                </path>
              </g>
            );
          })}
        </svg>

        {/* Right Side: Larger Faded Icon-only App Tiles */}
        {CIRCUIT_LINES.map((line) => {
          const isHighlighted = activeId === line.id;
          const leftPct = `${(line.iconX / 1480) * 100}%`;
          const topPct = `${(line.iconY / 680) * 100}%`;

          return (
            <button
              key={line.id}
              type="button"
              title={line.name}
              aria-label={line.name}
              onMouseEnter={() => setActiveId(line.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(line.id)}
              onBlur={() => setActiveId(null)}
              style={{ left: leftPct, top: topPct }}
              className={`pointer-events-auto absolute flex h-16 w-16 -translate-y-1/2 cursor-pointer items-center justify-center rounded-2xl border transition-all duration-200 xl:h-20 xl:w-20 ${
                isHighlighted
                  ? 'scale-105 border-[#60a5fa] bg-white opacity-95 shadow-[0_10px_28px_rgba(96,165,250,0.22)]'
                  : 'border-[#60a5fa]/25 bg-white/60 opacity-45 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-[#60a5fa]/60 hover:bg-white/90 hover:opacity-90'
              }`}
            >
              <AppIcon id={line.id} />
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
