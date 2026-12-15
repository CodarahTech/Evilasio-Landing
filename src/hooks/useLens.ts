import { useEffect } from 'react';
import { isFinePointer, isMotionEnabled, safeEffect } from '../lib/motion';

export function useLens(): void {
  useEffect(() => safeEffect(() => {
    const fig = document.querySelector<HTMLElement>('[data-lens]');
    const layer = document.querySelector<HTMLElement>('[data-lens-layer]');
    const ring = document.querySelector<HTMLElement>('[data-lens-ring]');
    if (!fig || !layer || !ring) return;

    const desktopPointer = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
    let cleanupLens: (() => void) | undefined;

    const resetLens = () => {
      layer.style.removeProperty('clip-path');
      ring.style.removeProperty('transform');
      ring.style.removeProperty('opacity');
    };

    const attachLens = () => {
      cleanupLens?.();
      cleanupLens = undefined;

      // A lente é uma interação de hover; não deve cobrir a foto em telas touch/mobile.
      if (!desktopPointer.matches || !isFinePointer()) {
        resetLens();
        return;
      }

      const RADIUS = 90;
      const motion = isMotionEnabled();
      const ease = motion ? 0.18 : 1;
      const cur = { x: 0, y: 0, r: 0 };
      const tgt = { x: 0, y: 0, r: 0 };
      let raf: number | null = null;

      const draw = () => {
        cur.x += (tgt.x - cur.x) * ease;
        cur.y += (tgt.y - cur.y) * ease;
        cur.r += (tgt.r - cur.r) * (motion ? 0.14 : 1);
        layer.style.clipPath = `circle(${cur.r.toFixed(1)}px at ${cur.x.toFixed(1)}px ${cur.y.toFixed(1)}px)`;
        ring.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0) scale(${0.6 + 0.4 * (cur.r / RADIUS)})`;
        ring.style.opacity = String(Math.min(1, cur.r / RADIUS));
        const settled =
          Math.abs(tgt.x - cur.x) < 0.1 && Math.abs(tgt.y - cur.y) < 0.1 && Math.abs(tgt.r - cur.r) < 0.1;
        raf = settled ? null : requestAnimationFrame(draw);
      };

      const kick = () => {
        if (raf === null) raf = requestAnimationFrame(draw);
      };

      const local = (event: PointerEvent) => {
        const bounds = fig.getBoundingClientRect();
        return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      };

      const onEnter = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const point = local(event);
        cur.x = tgt.x = point.x;
        cur.y = tgt.y = point.y;
        tgt.r = RADIUS;
        kick();
      };

      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const point = local(event);
        tgt.x = point.x;
        tgt.y = point.y;
        tgt.r = RADIUS;
        kick();
      };

      const closeLens = () => {
        tgt.r = 0;
        kick();
      };

      fig.addEventListener('pointerenter', onEnter);
      fig.addEventListener('pointermove', onMove);
      fig.addEventListener('pointerleave', closeLens);
      window.addEventListener('scroll', closeLens, { passive: true });

      cleanupLens = () => {
        fig.removeEventListener('pointerenter', onEnter);
        fig.removeEventListener('pointermove', onMove);
        fig.removeEventListener('pointerleave', closeLens);
        window.removeEventListener('scroll', closeLens);
        if (raf !== null) cancelAnimationFrame(raf);
        resetLens();
      };
    };

    attachLens();
    desktopPointer.addEventListener('change', attachLens);

    return () => {
      desktopPointer.removeEventListener('change', attachLens);
      cleanupLens?.();
      resetLens();
    };
  }, 'useLens'), []);
}
