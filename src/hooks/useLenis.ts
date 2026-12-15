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

function parseSavedAnchor(raw: unknown): SavedScrollAnchor | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Partial<SavedScrollAnchor>;
  const y =
    typeof candidate.y === 'number' && Number.isFinite(candidate.y) && candidate.y >= 0
      ? candidate.y
      : 0;
  const id = typeof candidate.id === 'string' && candidate.id.length > 0 ? candidate.id : null;
  const offset =
    typeof candidate.offset === 'number' && Number.isFinite(candidate.offset)
      ? candidate.offset
      : 0;
  return { id, offset, y };
}

function generateEntryId(): string {
  return typeof window.crypto?.randomUUID === 'function'
    ? window.crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getOrCreateEntryId(): string {
  try {
    const state = window.history.state as Record<string, unknown> | null;
    if (
      state &&
      typeof state === 'object' &&
      typeof state.__scrollEntryId === 'string' &&
      state.__scrollEntryId.length > 0
    ) {
      return state.__scrollEntryId;
    }
    const id = generateEntryId();
    const prevState = state && typeof state === 'object' ? state : {};
    window.history.replaceState({ ...prevState, __scrollEntryId: id }, '');
    return id;
  } catch {
    return `${window.location.pathname}${window.location.search}`;
  }
}

function readEntryAnchor(entryId: string, remove = false): SavedScrollAnchor | null {
  try {
    const key = `scroll:${entryId}`;
    const raw = window.sessionStorage.getItem(key);
    if (raw === null) return null;
    if (remove) window.sessionStorage.removeItem(key);
    return parseSavedAnchor(JSON.parse(raw));
  } catch {
    return null;
  }
}

function writeEntryAnchor(entryId: string, anchor: SavedScrollAnchor): void {
  try {
    window.sessionStorage.setItem(`scroll:${entryId}`, JSON.stringify(anchor));
  } catch {
    // Ignore storage restrictions.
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

export function saveCurrentScrollAnchor(): void {
  const entryId = getOrCreateEntryId();
  writeEntryAnchor(entryId, captureScrollAnchor());
}

export function pushAnchorHistoryEntry(hash: string): void {
  try {
    if (typeof window.history?.pushState !== 'function') return;
    const nextId = generateEntryId();
    window.history.pushState({ __scrollEntryId: nextId }, '', hash);
  } catch {
    // Ignore history restrictions.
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
    lenis.scrollTo(y, { immediate: true, force: true });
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
    lenis.scrollTo(target, { immediate: true, force: true });
  } else {
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
}

export function useLenis(): void {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const initialEntryId = getOrCreateEntryId();
    const rawSaved = readEntryAnchor(initialEntryId, true);
    const navType = getNavigationType();
    const savedAnchor =
      navType === 'reload' || navType === 'back_forward' ? rawSaved : null;

    let cancelled = false;
    let rafId: number | null = null;
    let popstateRafId: number | null = null;
    let settleRafId: number | null = null;
    let settleTimerId: number | null = null;
    let scrollSaveTimerId: number | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let userScrolled = false;

    const hasTarget = savedAnchor !== null || resolveHashTarget() !== null;
    let canAutoSaveScroll = !hasTarget;

    const persistCurrentOrPending = () => {
      const currentEntryId = getOrCreateEntryId();
      if (
        !canAutoSaveScroll &&
        savedAnchor !== null &&
        currentEntryId === initialEntryId &&
        window.scrollY <= 2
      ) {
        writeEntryAnchor(currentEntryId, savedAnchor);
        return;
      }
      writeEntryAnchor(currentEntryId, captureScrollAnchor());
    };

    const onPageHide = () => persistCurrentOrPending();
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') persistCurrentOrPending();
    };
    const onScrollSave = () => {
      if (!canAutoSaveScroll && getOrCreateEntryId() === initialEntryId) return;
      canAutoSaveScroll = true;
      if (scrollSaveTimerId !== null) window.clearTimeout(scrollSaveTimerId);
      scrollSaveTimerId = window.setTimeout(() => {
        scrollSaveTimerId = null;
        if (!cancelled) saveCurrentScrollAnchor();
      }, 80);
    };
    const onHashChange = () => {
      getOrCreateEntryId();
    };

    window.addEventListener('pagehide', onPageHide);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('scroll', onScrollSave, { passive: true });
    window.addEventListener('hashchange', onHashChange);

    const removeInputListeners = () => {
      window.removeEventListener('wheel', onUserScrollInput);
      window.removeEventListener('touchstart', onUserScrollInput);
      window.removeEventListener('pointerdown', onUserScrollInput);
      window.removeEventListener('keydown', onUserScrollInput);
    };

    const stopSettling = () => {
      userScrolled = true;
      canAutoSaveScroll = true;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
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
      removeInputListeners();
    };

    function onUserScrollInput() {
      stopSettling();
    }

    if (hasTarget) {
      window.addEventListener('wheel', onUserScrollInput, { passive: true });
      window.addEventListener('touchstart', onUserScrollInput, { passive: true });
      window.addEventListener('pointerdown', onUserScrollInput, { passive: true });
      window.addEventListener('keydown', onUserScrollInput, { passive: true });
    }

    const isPendingRestoreCancelled = () =>
      cancelled || userScrolled || getOrCreateEntryId() !== initialEntryId;

    const attachSettleGuard = (onSettle: () => void) => {
      if (!hasTarget || isPendingRestoreCancelled() || typeof ResizeObserver === 'undefined') return;

      let lastHeight = document.body.scrollHeight;
      resizeObserver = new ResizeObserver(() => {
        if (isPendingRestoreCancelled()) return;
        const nextHeight = document.body.scrollHeight;
        if (nextHeight === lastHeight) return;
        lastHeight = nextHeight;
        if (settleRafId !== null) cancelAnimationFrame(settleRafId);
        settleRafId = requestAnimationFrame(() => {
          settleRafId = null;
          if (!isPendingRestoreCancelled()) onSettle();
        });
      });
      resizeObserver.observe(document.body);
      settleTimerId = window.setTimeout(stopSettling, 2500);
    };

    const handlePopState = (activeLenis: Lenis | null) => {
      if (cancelled) return;
      stopSettling();
      if (scrollSaveTimerId !== null) {
        window.clearTimeout(scrollSaveTimerId);
        scrollSaveTimerId = null;
      }
      if (popstateRafId !== null) {
        cancelAnimationFrame(popstateRafId);
        popstateRafId = null;
      }

      const targetEntryId = getOrCreateEntryId();
      const targetAnchor = readEntryAnchor(targetEntryId, false);

      const restoreEntry = () => {
        if (targetAnchor !== null) {
          applyInitialScroll(targetAnchor, activeLenis);
          return;
        }
        const { hash } = window.location;
        if (!hash || hash === '#topo') {
          scrollToImmediate(0, activeLenis);
          return;
        }
        const target = resolveHashTarget();
        if (target) {
          if (activeLenis) {
            activeLenis.scrollTo(target, { immediate: true, force: true });
          } else {
            target.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        }
      };

      restoreEntry();
      if (activeLenis) ScrollTrigger.refresh();
      popstateRafId = requestAnimationFrame(() => {
        popstateRafId = null;
        if (cancelled) return;
        restoreEntry();
        if (activeLenis) ScrollTrigger.refresh();
      });
    };

    const removeSharedListeners = () => {
      if (popstateRafId !== null) {
        cancelAnimationFrame(popstateRafId);
        popstateRafId = null;
      }
      if (scrollSaveTimerId !== null) {
        window.clearTimeout(scrollSaveTimerId);
        scrollSaveTimerId = null;
      }
      window.removeEventListener('pagehide', onPageHide);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('scroll', onScrollSave);
      window.removeEventListener('hashchange', onHashChange);
    };

    if (!isMotionEnabled()) {
      document.documentElement.classList.remove('motion');
      const onPopStateStatic = () => handlePopState(null);
      window.addEventListener('popstate', onPopStateStatic);

      const restoreStatic = () => {
        if (isPendingRestoreCancelled()) return;
        rafId = requestAnimationFrame(() => {
          rafId = null;
          if (isPendingRestoreCancelled()) return;
          applyInitialScroll(savedAnchor, null);
          canAutoSaveScroll = true;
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
        stopSettling();
        window.removeEventListener('popstate', onPopStateStatic);
        removeSharedListeners();
      };
    }

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    let restored = false;

    const onLoad = () => ScrollTrigger.refresh();
    const onPopStateMotion = () => handlePopState(lenis);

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
      window.addEventListener('popstate', onPopStateMotion);

      const syncAndRestore = () => {
        lenis?.resize();
        ScrollTrigger.refresh();
        applyInitialScroll(savedAnchor, lenis);
        ScrollTrigger.refresh();
      };

      const settleAndRestore = () => {
        if (isPendingRestoreCancelled()) return;
        rafId = requestAnimationFrame(() => {
          rafId = null;
          if (isPendingRestoreCancelled()) return;
          if (!restored) {
            restored = true;
            syncAndRestore();
            canAutoSaveScroll = true;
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
      if (!isPendingRestoreCancelled()) {
        applyInitialScroll(savedAnchor, null);
        canAutoSaveScroll = true;
      }
      return () => {
        cancelled = true;
        stopSettling();
        window.removeEventListener('popstate', onPopStateMotion);
        removeSharedListeners();
      };
    }

    return () => {
      cancelled = true;
      stopSettling();
      window.removeEventListener('popstate', onPopStateMotion);
      removeSharedListeners();
      window.removeEventListener('load', onLoad);
      if (tick) gsap.ticker.remove(tick);
      if (lenisInstance === lenis) lenisInstance = null;
      lenis?.destroy();
    };
  }, []);
}
