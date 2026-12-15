import { useEffect } from 'react';
import { isFinePointer, isMotionEnabled, safeEffect } from '../lib/motion';

export function useLens(): void {
  useEffect(() => safeEffect(() => {
    if (!isFinePointer()) return;
    const fig = document.querySelector<HTMLElement>('[data-lens]');
    const layer = document.querySelector<HTMLElement>('[data-lens-layer]');
    const ring = document.querySelector<HTMLElement>('[data-lens-ring]');
    if (!fig || !layer || !ring) return;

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

    const local = (e: PointerEvent) => {
      const r = fig.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const p = local(e);
      cur.x = tgt.x = p.x;
      cur.y = tgt.y = p.y;
      tgt.r = RADIUS;
      kick();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const p = local(e);
      tgt.x = p.x;
      tgt.y = p.y;
      tgt.r = RADIUS;
      kick();
    };

    const onLeave = () => {
      tgt.r = 0;
      kick();
    };

    fig.addEventListener('pointerenter', onEnter);
    fig.addEventListener('pointermove', onMove);
    fig.addEventListener('pointerleave', onLeave);

    return () => {
      fig.removeEventListener('pointerenter', onEnter);
      fig.removeEventListener('pointermove', onMove);
      fig.removeEventListener('pointerleave', onLeave);
      if (raf !== null) cancelAnimationFrame(raf);
      layer.style.removeProperty('clip-path');
      ring.style.removeProperty('transform');
      ring.style.removeProperty('opacity');
    };
  }, 'useLens'), []);
}
