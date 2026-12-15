import { useEffect } from 'react';
import Lenis from 'lenis';
import {
  ensureScrollTrigger,
  fallbackToStaticMotion,
  gsap,
  isMotionEnabled,
  ScrollTrigger,
} from '../lib/motion';

let lenisInstance: Lenis | null = null;

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function useLenis(): void {
  useEffect(() => {
    if (!isMotionEnabled()) {
      document.documentElement.classList.remove('motion');
      return;
    }

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    let rafId: number | null = null;
    let cancelled = false;

    const onLoad = () => ScrollTrigger.refresh();

    try {
      ensureScrollTrigger();

      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2,
      });
      lenisInstance = lenis;

      lenis.on('scroll', ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      window.addEventListener('load', onLoad);

      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (!cancelled) ScrollTrigger.refresh();
      });

      if (document.fonts?.ready) {
        void document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });
      }
    } catch (err) {
      console.error('[useLenis]', err);
      fallbackToStaticMotion();
      return;
    }

    return () => {
      cancelled = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('load', onLoad);
      if (tick) gsap.ticker.remove(tick);
      if (lenisInstance === lenis) lenisInstance = null;
      lenis?.destroy();
    };
  }, []);
}
