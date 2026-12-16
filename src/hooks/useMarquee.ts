import { useEffect, type RefObject } from 'react';
import { debounce, ensureScrollTrigger, gsap, isMotionEnabled, safeEffect, ScrollTrigger } from '../lib/motion';

export function useMarquee(
  wrapRef: RefObject<HTMLDivElement | null>,
  trackRef: RefObject<HTMLDivElement | null>,
): void {
  useEffect(() => safeEffect(() => {
    if (!isMotionEnabled()) return;
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    ensureScrollTrigger();

    const group = track.querySelector<HTMLElement>('.faixa__group');
    if (!group) return;

    let gw = 0;
    let x = 0;
    let dir = -1;
    let boost = 0;
    const hover = { f: 1 };
    let active = false;
    const BASE = 70;

    const build = () => {
      track.querySelectorAll('.faixa__group[aria-hidden]').forEach((g) => g.remove());
      gw = group.getBoundingClientRect().width;
      if (!gw) return;
      const needed = Math.ceil((window.innerWidth * 1.5) / gw) + 1;
      for (let i = 0; i < needed; i++) {
        const clone = group.cloneNode(true) as HTMLElement;
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      }
    };

    build();
    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) build();
      });
    }

    const onResize = debounce(build, 200);
    window.addEventListener('resize', onResize);

    const st = ScrollTrigger.create({
      trigger: wrap,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        active = self.isActive;
      },
      onUpdate: (self) => {
        const v = self.getVelocity();
        if (Math.abs(v) > 20) dir = v > 0 ? -1 : 1;
        boost = Math.min(5, Math.abs(v) / 400);
      },
    });

    const onEnter = () => gsap.to(hover, { f: 0, duration: 0.8, ease: 'power3.out' });
    const onLeave = () => gsap.to(hover, { f: 1, duration: 0.8, ease: 'power3.out' });
    wrap.addEventListener('pointerenter', onEnter);
    wrap.addEventListener('pointerleave', onLeave);

    const tick = (_time: number, dt: number) => {
      if (!active || !gw || !isMotionEnabled()) return;
      boost += (0 - boost) * 0.05;
      x += dir * BASE * (1 + boost) * hover.f * (dt / 1000);
      x = ((x % gw) - gw) % gw;
      track.style.setProperty('--faixa-x', `${x.toFixed(2)}px`);
    };
    gsap.ticker.add(tick);

    return () => {
      cancelled = true;
      onResize.cancel();
      window.removeEventListener('resize', onResize);
      wrap.removeEventListener('pointerenter', onEnter);
      wrap.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf(hover);
      gsap.ticker.remove(tick);
      st.kill();
      track.querySelectorAll('.faixa__group[aria-hidden]').forEach((g) => g.remove());
      track.style.removeProperty('--faixa-x');
    };
  }, 'useMarquee'), [wrapRef, trackRef]);
}
