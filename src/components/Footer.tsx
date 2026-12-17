import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const FOOTER_COLUMNS = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#build' },
      { label: 'Privacy', href: '#privacy' },
      { label: 'Terms of Service', href: '#terms' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: '+91 8691949163', href: 'tel:+910000000000' },
      { label: 'info@aspord.com', href: 'mailto:info@aspord.com' },
      {
        label: '@aspordbusiness',
        href: 'https://instagram.com/aspordbusiness',
        external: true,
      },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="build"
      className="relative w-full overflow-hidden bg-white pt-24 text-[#14356a] sm:pt-28 lg:pt-32"
    >
      {/* Smooth fade from page surface (#f2f2f2) into white footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-28 bg-gradient-to-b from-[var(--color-surface)] to-white sm:h-36"
      />
      {/* Top 4-Area Navigation & Newsletter Row */}
      <div className="relative z-20 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Brand Block */}
          <div className="lg:col-span-4">
            <a href="#" className="inline-flex items-center gap-2.5">
              <img
                src="/logo.png?v=2"
                alt="ASPORD"
                className="h-7 w-auto object-contain"
              />
              <span className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[#14356a]">
                ASPORD
              </span>
            </a>

            <p className="mt-4 max-w-[270px] text-sm leading-relaxed text-[#3b5988]">
              ASPORD keeps your systems and workflows in sync, so your team
              never wastes hours on manual work.
            </p>
          </div>

          {/* Middle Company & Connect Columns */}
          <div className="grid grid-cols-2 gap-10 lg:col-span-4 lg:justify-items-center">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.04em] text-[#14356a] uppercase">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#3b5988]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={'external' in link && link.external ? '_blank' : undefined}
                        rel={'external' in link && link.external ? 'noreferrer' : undefined}
                        className="transition-colors duration-200 hover:text-[#005ecd]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right Newsletter Box */}
          <div className="lg:col-span-4">
            <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#14356a]">
              Subscribe to our newsletter
            </h3>

            <form onSubmit={handleSubmit} className="mt-4">
              <div className="flex items-center gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="you@example.com"
                  aria-label="Email address"
                  className="h-[46px] w-full rounded-full bg-[var(--color-pill-muted)]/45 px-5 text-sm text-[#0f0f0f] placeholder-[#5a6577] transition-colors duration-200 focus:bg-[var(--color-pill-muted)]/60 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--color-brand)] text-white transition-all duration-200 hover:bg-[var(--color-brand-hover)] active:scale-95"
                >
                  {subscribed ? (
                    <Check className="h-4 w-4" strokeWidth={2.4} />
                  ) : (
                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                  )}
                </button>
              </div>
              <p className="mt-2.5 pl-4 text-xs text-[#5d79a6]">
                {subscribed
                  ? 'Thanks for subscribing—stay tuned.'
                  : 'Unsubscribe anytime'}
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Bluish Bottom ASPORD Wordmark (sits cleanly above the z-[1] sand layer) */}
      <div className="relative z-10 mt-16 w-full sm:mt-20 lg:mt-24">
        {/* Soft bluish ambient glow along the bottom behind ASPORD */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[240px]"
          style={{
            background:
              'radial-gradient(ellipse 80% 75% at 50% 100%, rgba(0, 94, 205, 0.14) 0%, rgba(29, 99, 245, 0.06) 48%, rgba(255, 255, 255, 0) 85%)',
          }}
        />

        {/* Giant Bluish-Shade ASPORD Wordmark Along Bottom Edge (upper ~80% visible) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 flex justify-center overflow-hidden select-none"
        >
          <span className="translate-y-[20%] bg-gradient-to-b from-[#005ecd]/32 via-[#1d63f5]/22 to-[#005ecd]/12 bg-clip-text font-[family-name:var(--font-display)] text-[clamp(4.5rem,19vw,18rem)] leading-[0.85] font-semibold tracking-[-0.04em] text-transparent">
            ASPORD
          </span>
        </div>
      </div>
    </footer>
  );
}
