import { useEffect } from 'react';
import Lenis from 'lenis';
import { ensureScrollTrigger, gsap, isMotionEnabled, ScrollTrigger } from '../lib/motion';

let lenisInstance: Lenis | null = null;

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function useLenis(): void {
  useEffect(() => {
    (window as Window & { __motionReady?: boolean }).__motionReady = true;

    if (!isMotionEnabled()) {
      document.documentElement.classList.remove('motion');
      return;
    }

    ensureScrollTrigger();

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisInstance = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', onLoad);
      gsap.ticker.remove(tick);
      if (lenisInstance === lenis) lenisInstance = null;
      lenis.destroy();
    };
  }, []);
}
