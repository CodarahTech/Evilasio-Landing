import { useEffect } from 'react';
import { debounce, ensureScrollTrigger, gsap, isMotionEnabled, safeEffect, ScrollTrigger } from '../lib/motion';

export function useFooterFit(): void {
  useEffect(() => safeEffect(() => {
    const fitLines = Array.from(document.querySelectorAll<HTMLElement>('[data-fit]'));
    if (fitLines.length === 0) return;

    const fitFooter = () => {
      fitLines.forEach((line) => {
        const parent = line.parentElement;
        if (!parent) return;
        const box = parent.clientWidth;
        line.style.fontSize = '100px';
        line.style.width = 'max-content';
        const w = line.getBoundingClientRect().width;
        line.style.width = '';
        if (w > 0) line.style.fontSize = `${(100 * box) / w * 0.985}px`;
      });
    };

    const motion = isMotionEnabled();
    const originals = fitLines.map((line) => line.textContent ?? '');
    let st: ScrollTrigger | null = null;
    let charsTween: gsap.core.Tween | null = null;

    if (motion) {
      ensureScrollTrigger();
      const chars: HTMLSpanElement[] = [];
      fitLines.forEach((line) => {
        const text = line.textContent ?? '';
        line.textContent = '';
        Array.from(text).forEach((ch) => {
          const s = document.createElement('span');
          s.className = 'ch';
          s.textContent = ch;
          line.appendChild(s);
          chars.push(s);
        });
      });

      fitFooter();
      gsap.set(chars, { yPercent: 110 });
      const triggerEl = document.querySelector<HTMLElement>('[data-footer-mark]');
      if (triggerEl) {
        st = ScrollTrigger.create({
          trigger: triggerEl,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            charsTween = gsap.to(chars, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.045 });
          },
        });
      }
    } else {
      fitFooter();
    }

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          fitFooter();
          if (motion) ScrollTrigger.refresh();
        }
      });
    }

    const onResize = debounce(() => {
      fitFooter();
    }, 150);
    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      onResize.cancel();
      window.removeEventListener('resize', onResize);
      charsTween?.kill();
      if (st) st.kill();
      fitLines.forEach((line, i) => {
        line.textContent = originals[i] ?? '';
        line.style.fontSize = '';
        line.style.width = '';
      });
    };
  }, 'useFooterFit'), []);
}
