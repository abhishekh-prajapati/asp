import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS: readonly { label: string; href: string }[] = [];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-transparent backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex min-h-[80px] w-full max-w-[1480px] items-center justify-between gap-4 px-6 py-4 sm:px-8 lg:gap-6 lg:px-10"
      >
        {/* Brand Logo */}
        <a
          href="#"
          aria-label="Home"
          className="inline-flex shrink-0 items-center text-black transition-opacity duration-150 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          <BrandLogo className="h-8 w-auto sm:h-9" />
        </a>

        {/* Center Navigation Links */}
        <ul className="mx-auto hidden items-center justify-center gap-6 lg:flex xl:gap-10 2xl:gap-14">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="group relative py-2 font-[family-name:var(--font-display)] text-[13px] font-medium tracking-[0.04em] text-[#0f0f0f] uppercase transition-opacity duration-150 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                {item.label}
                <span className="absolute right-0 bottom-0.5 left-0 h-[1.5px] origin-left scale-x-0 bg-current transition-transform duration-150 ease-out group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        {/* Right Action Controls */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#demo"
            className="hidden h-[46px] items-center justify-center rounded-full bg-[var(--color-pill-muted)] px-5 font-[family-name:var(--font-display)] text-[13px] font-medium tracking-[0.04em] whitespace-nowrap text-[#0f0f0f] uppercase transition-all duration-150 hover:bg-[var(--color-pill-muted-hover)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-black active:scale-[0.98] sm:inline-flex xl:px-7"
          >
            REQUEST A DEMO
          </a>

          <a
            href="#build"
            className="hidden h-[46px] items-center justify-center rounded-full bg-black px-5 font-[family-name:var(--font-display)] text-[13px] font-medium tracking-[0.04em] whitespace-nowrap text-white uppercase transition-all duration-150 hover:bg-[#1f1f1f] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-black active:scale-[0.98] sm:inline-flex xl:px-7"
          >
            BUILD WITH US
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-menu-drawer"
            className="inline-flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--color-brand)] text-white transition-all duration-150 hover:bg-[var(--color-brand-hover)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-brand)]"
          >
            <span className="flex w-[18px] flex-col items-start justify-center gap-[5px]" aria-hidden="true">
              <span
                className={`block h-[2px] w-[18px] rounded-full bg-current transition-transform duration-200 ease-out ${
                  menuOpen ? 'translate-y-[3.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[2px] rounded-full bg-current transition-all duration-200 ease-out ${
                  menuOpen ? 'w-[18px] -translate-y-[3.5px] -rotate-45' : 'w-[11px]'
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Animated Slide-down Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full right-0 left-0 border-t border-black/10 bg-[var(--color-surface)] px-6 py-7 shadow-lg"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-6">
              <ul className="flex flex-col gap-4">
                {NAV_LINKS.map((item, idx) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="inline-block font-[family-name:var(--font-display)] text-lg font-medium tracking-[0.04em] text-[#0f0f0f] uppercase transition-opacity hover:opacity-60"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2.5 pt-2 sm:hidden">
                <a
                  href="#demo"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-[46px] items-center justify-center rounded-full bg-[var(--color-pill-muted)] px-6 font-[family-name:var(--font-display)] text-xs font-medium tracking-[0.04em] text-[#0f0f0f] uppercase"
                >
                  REQUEST A DEMO
                </a>
                <a
                  href="#build"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-[46px] items-center justify-center rounded-full bg-black px-6 font-[family-name:var(--font-display)] text-xs font-medium tracking-[0.04em] text-white uppercase"
                >
                  BUILD WITH US
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
