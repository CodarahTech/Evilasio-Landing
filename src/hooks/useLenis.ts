import { useEffect } from 'react';
import Lenis from 'lenis';
import {
  ensureScrollTrigger,
  fallbackToStaticMotion,
  gsap,
  isMotionEnabled,
  ScrollTrigger,
} from '../lib/motion';

interface SavedScrollAnchor {
  id: string | null;
  offset: number;
  y: number;
}

let lenisInstance: Lenis | null = null;

export function getLenis(): Lenis | null {
  return lenisInstance;
}

function getScrollKey(): string {
  return `scroll:${window.location.pathname}${window.location.search}`;
}

function getNavigationType(): string {
  try {
    const entry = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;
    return entry?.type ?? 'navigate';
  } catch {
    return 'navigate';
  }
}

function readAndClearSavedAnchor(key: string): SavedScrollAnchor | null {
  try {
    const raw = window.sessionStorage.getItem(key);
    if (raw === null) return null;
    window.sessionStorage.removeItem(key);
    const parsed = JSON.parse(raw) as Partial<SavedScrollAnchor> | null;
    if (!parsed || typeof parsed !== 'object') return null;
    const y = typeof parsed.y === 'number' && Number.isFinite(parsed.y) && parsed.y >= 0 ? parsed.y : 0;
    const id = typeof parsed.id === 'string' && parsed.id.length > 0 ? parsed.id : null;
    const offset =
      typeof parsed.offset === 'number' && Number.isFinite(parsed.offset) ? parsed.offset : 0;
    return { id, offset, y };
  } catch {
    return null;
  }
}

function captureScrollAnchor(): SavedScrollAnchor {
  const y = Math.round(window.scrollY);
  if (y <= 2) {
    return { id: null, offset: 0, y: 0 };
  }

  const sections = document.querySelectorAll<HTMLElement>('main > section[id]');
  let chosen: HTMLElement | null = null;
  let chosenTop = 0;

  for (const section of sections) {
    const top = section.getBoundingClientRect().top;
    if (top <= 48) {
      chosen = section;
      chosenTop = top;
    } else {
      break;
    }
  }

  if (chosen) {
    return {
      id: chosen.id,
      offset: Math.round(-chosenTop),
      y,
    };
  }

  return { id: null, offset: 0, y };
}

function saveScrollAnchor(key: string): void {
  try {
    const anchor = captureScrollAnchor();
    window.sessionStorage.setItem(key, JSON.stringify(anchor));
  } catch {
    // Ignore storage restrictions (e.g. private browsing quota errors).
  }
}

function resolveHashTarget(): HTMLElement | null {
  const { hash } = window.location;
  if (!hash || hash === '#topo') return null;
  try {
    return document.querySelector<HTMLElement>(hash);
  } catch {
    return null;
  }
}

function scrollToImmediate(y: number, lenis: Lenis | null): void {
  if (lenis) {
    lenis.scrollTo(y, { immediate: true });
  } else {
    window.scrollTo({ top: y, behavior: 'instant' });
  }
}

function applyInitialScroll(savedAnchor: SavedScrollAnchor | null, lenis: Lenis | null): void {
  if (savedAnchor !== null) {
    if (savedAnchor.id) {
      const section = document.getElementById(savedAnchor.id);
      if (section) {
        const targetY = Math.max(
          0,
          Math.round(window.scrollY + section.getBoundingClientRect().top + savedAnchor.offset)
        );
        scrollToImmediate(targetY, lenis);
        return;
      }
    }
    scrollToImmediate(savedAnchor.y, lenis);
    return;
  }

  const target = resolveHashTarget();
  if (!target) return;

  if (lenis) {
    lenis.scrollTo(target, { immediate: true });
  } else {
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
}

export function useLenis(): void {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const scrollKey = getScrollKey();
    const rawSaved = readAndClearSavedAnchor(scrollKey);
    const navType = getNavigationType();
    const savedAnchor =
      navType === 'reload' || navType === 'back_forward' ? rawSaved : null;

    const onPageHide = () => saveScrollAnchor(scrollKey);
    window.addEventListener('pagehide', onPageHide);

    let cancelled = false;
    let rafId: number | null = null;
    let settleRafId: number | null = null;
    let settleTimerId: number | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let userScrolled = false;

    const hasTarget = savedAnchor !== null || resolveHashTarget() !== null;

    const stopSettling = () => {
      userScrolled = true;
      if (settleRafId !== null) {
        cancelAnimationFrame(settleRafId);
        settleRafId = null;
      }
      if (settleTimerId !== null) {
        window.clearTimeout(settleTimerId);
        settleTimerId = null;
      }
      resizeObserver?.disconnect();
      resizeObserver = null;
      window.removeEventListener('wheel', stopSettling);
      window.removeEventListener('touchstart', stopSettling);
      window.removeEventListener('pointerdown', stopSettling);
      window.removeEventListener('keydown', stopSettling);
    };

    const attachSettleGuard = (onSettle: () => void) => {
      if (!hasTarget || typeof ResizeObserver === 'undefined') return;
      window.addEventListener('wheel', stopSettling, { passive: true });
      window.addEventListener('touchstart', stopSettling, { passive: true });
      window.addEventListener('pointerdown', stopSettling, { passive: true });
      window.addEventListener('keydown', stopSettling, { passive: true });

      let lastHeight = document.body.scrollHeight;
      resizeObserver = new ResizeObserver(() => {
        if (cancelled || userScrolled) return;
        const nextHeight = document.body.scrollHeight;
        if (nextHeight === lastHeight) return;
        lastHeight = nextHeight;
        if (settleRafId !== null) cancelAnimationFrame(settleRafId);
        settleRafId = requestAnimationFrame(() => {
          settleRafId = null;
          if (!cancelled && !userScrolled) onSettle();
        });
      });
      resizeObserver.observe(document.body);
      settleTimerId = window.setTimeout(stopSettling, 2500);
    };

    if (!isMotionEnabled()) {
      document.documentElement.classList.remove('motion');
      const restoreStatic = () => {
        if (cancelled) return;
        rafId = requestAnimationFrame(() => {
          rafId = null;
          if (cancelled) return;
          applyInitialScroll(savedAnchor, null);
          attachSettleGuard(() => applyInitialScroll(savedAnchor, null));
        });
      };

      if (document.fonts?.ready) {
        void document.fonts.ready.then(restoreStatic);
      } else {
        restoreStatic();
      }

      return () => {
        cancelled = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
        stopSettling();
        window.removeEventListener('pagehide', onPageHide);
      };
    }

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    let restored = false;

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

      const syncAndRestore = () => {
        lenis?.resize();
        ScrollTrigger.refresh();
        applyInitialScroll(savedAnchor, lenis);
        ScrollTrigger.refresh();
      };

      const settleAndRestore = () => {
        if (cancelled) return;
        rafId = requestAnimationFrame(() => {
          rafId = null;
          if (cancelled) return;
          if (!restored) {
            restored = true;
            syncAndRestore();
            attachSettleGuard(syncAndRestore);
          }
        });
      };

      if (document.fonts?.ready) {
        void document.fonts.ready.then(settleAndRestore);
      } else {
        settleAndRestore();
      }
    } catch (err) {
      console.error('[useLenis]', err);
      fallbackToStaticMotion();
      applyInitialScroll(savedAnchor, null);
      return () => {
        cancelled = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
        stopSettling();
        window.removeEventListener('pagehide', onPageHide);
      };
    }

    return () => {
      cancelled = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      stopSettling();
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('load', onLoad);
      if (tick) gsap.ticker.remove(tick);
      if (lenisInstance === lenis) lenisInstance = null;
      lenis?.destroy();
    };
  }, []);
}
