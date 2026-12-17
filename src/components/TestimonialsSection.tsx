import { motion } from 'framer-motion';

interface TestimonialItem {
  id: string;
  quoteBefore: string;
  highlight: string;
  quoteAfter: string;
  author: string;
  company: string;
  hasMotorsBadge?: boolean;
  hasStationeryBadge?: boolean;
  logoSrc?: string;
  cardTheme?: 'warm' | 'blue' | 'emerald';
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quoteBefore:
      'Before this, we used to sit at the counter writing bills in a book and double-checking totals while customers waited. Now I just enter the details and ',
    highlight: 'the bill is ready in seconds with zero tension',
    quoteAfter: '. Even my staff picked it up on day one. Really happy with the work.',
    author: 'Akhilesh Prajapati',
    company: 'Bhawani Motors · Mumbai',
    hasMotorsBadge: true,
  },
  {
    id: 't2',
    quoteBefore:
      'In the age of AI, the cost of maintaining a large sales team was becoming a major challenge for our agency. They built an ',
    highlight: 'AI-powered WhatsApp chatbot directly integrated with our CRM',
    quoteAfter:
      '—as a result, our team has become much more active. Highly recommend their services.',
    author: 'Atul',
    company: 'Atul Codex · Mumbai',
    logoSrc: '/client-logo-2.png',
    cardTheme: 'blue',
  },
  {
    id: 't3',
    quoteBefore:
    'Working with Aspord to grow our digital presence has been a great experience. The team ',
    highlight:
      'understood our needs, shared creative ideas, and delivered our UI project',
    quoteAfter:
      ' with real support for local business needs. Would gladly recommend them to other shop owners!',
    author: 'Vraj Gami',
    company: 'Shree Ambika Stationery and Xerox · Navi Mumbai',
    hasStationeryBadge: true,
    cardTheme: 'emerald',
  },
  {
    id: 't4',
    quoteBefore:
      'They listened patiently to our problems and felt less like an agency and more like ',
    highlight: 'our own tech team',
    quoteAfter: '. Simple plan, fast delivery.',
    author: 'Co-Founder',
    company: 'Summit Studio',
  },
  {
    id: 't5',
    quoteBefore:
      'Orders, stock updates, and invoices now stay synced across Gmail, Sheets, and Slack ',
    highlight: 'without anyone copy-pasting data',
    quoteAfter: ' all evening.',
    author: 'Operations Manager',
    company: 'Redwood Supply',
  },
  {
    id: 't6',
    quoteBefore: 'Our reply time ',
    highlight: 'dropped from hours to under a minute',
    quoteAfter:
      '. Customers love how fast we respond, and our team can finally focus on real work.',
    author: 'Practice Manager',
    company: 'Meridian Dental',
  },
];

// Indian traditional saffron-maroon & gold lotus-crest emblem badge
function MotorsEmblemLogo() {
  return (
    <div
      aria-label="Motors Client Emblem"
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#f59e0b]/45 bg-gradient-to-br from-[#881337] via-[#b91c1c] to-[#d97706] text-[#fef3c7] shadow-[0_6px_18px_rgba(159,18,57,0.24)] ring-2 ring-[#fde68a]/50 ring-offset-1"
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className="h-7 w-7"
        aria-hidden="true"
      >
        {/* Decorative outer dotted mandala ring */}
        <circle
          cx="20"
          cy="20"
          r="16.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="2 2.6"
          strokeOpacity="0.8"
        />
        {/* Inner royal crest circle */}
        <circle
          cx="20"
          cy="20"
          r="12.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeOpacity="0.92"
        />
        {/* Traditional 3-petal lotus crown motif */}
        <path
          d="M 20 9.5 C 22.8 13.5, 22.8 17.5, 20 20.5 C 17.2 17.5, 17.2 13.5, 20 9.5 Z"
          fill="currentColor"
          fillOpacity="0.95"
        />
        <path
          d="M 19.2 20.2 C 15.2 19.2, 12.2 16.8, 11.2 13.4 C 14.8 13.8, 17.6 16.2, 19.2 20.2 Z"
          fill="currentColor"
          fillOpacity="0.82"
        />
        <path
          d="M 20.8 20.2 C 24.8 19.2, 27.8 16.8, 28.8 13.4 C 25.2 13.8, 22.4 16.2, 20.8 20.2 Z"
          fill="currentColor"
          fillOpacity="0.82"
        />
        {/* Ornamental base arch & tilak bindi */}
        <path
          d="M 13.5 24.5 Q 20 28.5 26.5 24.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="20" cy="23.2" r="1.4" fill="currentColor" />
      </svg>
    </div>
  );
}

// Clean custom stationery & print emblem badge
function StationeryEmblemLogo() {
  return (
    <div
      aria-label="Stationery Client Emblem"
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-gradient-to-br from-[#065f46] via-[#047857] to-[#0d9488] text-emerald-50 shadow-[0_6px_18px_rgba(4,120,87,0.22)]"
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <rect
          x="7"
          y="8"
          width="15"
          height="20"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeOpacity="0.9"
        />
        <path
          d="M 11 13 H 18 M 11 17 H 18 M 11 21 H 15"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
        <path
          d="M 21 25 L 28.5 13.5 L 25.5 11.5 L 18 23 L 17.5 26.5 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

// Fine editorial grain texture encoded as a lightweight SVG data URI
const CARD_GRAIN_BG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.55'/%3E%3C/svg%3E")`;

export function TestimonialsSection() {
  return (
    <section
      id="about"
      aria-label="Our Happy Clients"
      className="relative w-full bg-[var(--color-surface)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Heading & Small Description */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ y: 22, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,4.4vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#0f0f0f]"
          >
            Our Happy{' '}
            <span className="text-[var(--color-accent)]">Clients</span>
          </motion.h2>
          <motion.p
            initial={{ y: 14, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#737373] sm:text-base"
          >
            Businesses that replaced repetitive manual work with custom software
            and quiet, reliable automation.
          </motion.p>
        </div>

        {/* Clean 3x2 Textured Rounded Testimonial Boxes */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {TESTIMONIALS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] border p-8 shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 sm:min-h-[325px] sm:p-9 ${item.hasMotorsBadge || item.cardTheme === 'warm'
                ? 'border-[#b91c1c]/15 bg-[#fffdfb] hover:border-[#b91c1c]/30 hover:shadow-[0_18px_44px_rgba(185,28,28,0.1)]'
                : item.cardTheme === 'blue'
                  ? 'border-[#1d4ed8]/15 bg-[#fbfdff] hover:border-[#1d4ed8]/30 hover:shadow-[0_18px_44px_rgba(29,78,216,0.11)]'
                    : item.cardTheme === 'emerald'
          ? 'border-emerald-700/15 bg-[#fbfffd] hover:border-emerald-700/30 hover:shadow-[0_18px_44px_rgba(4,120,87,0.1)]'
          : 'border-black/[0.08] bg-[#fcfcfd] hover:border-[#005ecd]/25 hover:shadow-[0_18px_44px_rgba(0,94,205,0.08)]'
                }`}
            >
          {/* Subtle Tactile Dot + Fine Grain Card Background Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.42]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(15, 23, 42, 0.065) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-multiply"
            style={{ backgroundImage: CARD_GRAIN_BG }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                item.hasMotorsBadge || item.cardTheme === 'warm'
                  ? 'radial-gradient(circle at 92% 12%, rgba(217, 119, 6, 0.16) 0%, rgba(185, 28, 28, 0.09) 36%, rgba(136, 19, 55, 0.03) 60%, rgba(255, 253, 251, 0) 82%)'
                  : item.cardTheme === 'blue'
                    ? 'radial-gradient(circle at 92% 12%, rgba(59, 130, 246, 0.18) 0%, rgba(29, 78, 216, 0.09) 38%, rgba(30, 64, 175, 0.03) 62%, rgba(251, 253, 255, 0) 84%)'
                        : item.cardTheme === 'emerald'
          ? 'radial-gradient(circle at 92% 12%, rgba(16, 185, 129, 0.16) 0%, rgba(4, 120, 87, 0.08) 38%, rgba(6, 95, 70, 0.03) 62%, rgba(251, 255, 253, 0) 84%)'
          : 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 55%, rgba(0, 94, 205, 0.04) 100%)',
                }}
              />

          {/* Quote Content */}
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3">
              <span
                aria-hidden="true"
                className="block font-[family-name:var(--font-display)] text-4xl leading-none font-bold text-[var(--color-accent)]"
              >
                &ldquo;
              </span>
              {item.hasMotorsBadge && <MotorsEmblemLogo />}
              {item.hasStationeryBadge && <StationeryEmblemLogo />}
              {item.logoSrc && (
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#1d4ed8]/15 bg-white shadow-[0_6px_18px_rgba(29,78,216,0.16)]">
                  <img
                    src={item.logoSrc}
                    alt=""
                    className="h-full w-full scale-[1.18] object-cover"
                  />
                </div>
              )}
            </div>

            <p className="mt-4 font-[family-name:var(--font-display)] text-[17px] leading-[1.52] font-medium tracking-[-0.015em] text-[#111827] sm:text-[18.5px]">
              {item.quoteBefore}
              <span className="rounded bg-[#005ecd]/[0.09] px-1.5 py-0.5 font-semibold text-[var(--color-accent)]">
                {item.highlight}
              </span>
              {item.quoteAfter}
            </p>
          </div>

          {/* Client Attribution */}
          <div className="relative z-10 mt-8 border-t border-black/[0.06] pt-4">
            <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#0f0f0f]">
              {item.author}
            </p>
            <p className="mt-0.5 font-mono text-xs text-[#6b7280]">
              {item.company}
            </p>
          </div>
        </motion.article>
          ))}
      </div>
    </div>
    </section >
  );
}
