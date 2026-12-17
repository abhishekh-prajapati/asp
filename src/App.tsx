import { useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ChaosToOrderSection } from './components/ChaosToOrderSection';
import { VerticalFlowSection } from './components/VerticalFlowSection';
import { SystemsStackSection } from './components/SystemsStackSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';

export function App() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.055,
      wheelMultiplier: 0.55,
      touchMultiplier: 0.8,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--color-surface)] text-[var(--color-ink)]">
      {/* Curved-arc Clario-inspired electric-blue gradient with fine editorial grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 z-0 h-[78vh] min-h-[580px] overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 108% 88% at 50% -10%, #1d63f5 0%, #4b89f8 26%, #99c0fc 54%, #d4e6fe 76%, rgba(242, 242, 242, 0) 96%)',
        }}
      >
        {/* Subtle fine film-grain texture masked along the exact same curved arc */}
        <div
          className="h-full w-full opacity-[0.18] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            maskImage:
              'radial-gradient(ellipse 108% 88% at 50% -10%, black 0%, black 54%, transparent 92%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 108% 88% at 50% -10%, black 0%, black 54%, transparent 92%)',
          }}
        />
      </div>
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <ChaosToOrderSection />
        <VerticalFlowSection />
        <SystemsStackSection />
        <ProcessSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
