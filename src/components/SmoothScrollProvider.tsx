import React, { createContext, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';

interface SmoothScrollContextValue {
  scrollToTopInstant: () => void;
  scrollToElement: (id: string) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTopInstant: () => window.scrollTo(0, 0),
  scrollToElement: (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  },
});

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Silky damped executive inertia (desktop wheel smoothed, native touch crisp)
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      syncTouch: false,
      touchMultiplier: 1.3,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTopInstant = () => {
    if (lenisRef.current) {
      lenisRef.current.stop();
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
      lenisRef.current.start();
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -112, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ scrollToTopInstant, scrollToElement }}>
      {children}
    </SmoothScrollContext.Provider>
  );
};

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
