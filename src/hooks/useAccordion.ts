import { useEffect, type RefObject } from 'react';
import { ensureScrollTrigger, gsap, isMotionEnabled, safeEffect, ScrollTrigger } from '../lib/motion';

export function useAccordion(section: RefObject<HTMLElement | null>) {
  useEffect(() => safeEffect(() => {
    const root = section.current;
    if (!root) return;

    const motion = isMotionEnabled();
    if (motion) ensureScrollTrigger();

    const context = gsap.context(() => {}, root);
    let refreshTimer: number | undefined;
    const refresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 80);
    };

    const cleanups = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-accordion]'), (button) => {
      const panelId = button.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel || !root.contains(panel)) return;

      const expanded = button.getAttribute('aria-expanded');
      const hidden = panel.hidden;
      const topics = panel.querySelectorAll('li');
      button.setAttribute('aria-expanded', 'false');
      panel.hidden = true;

      const toggle = () => {
        const open = button.getAttribute('aria-expanded') !== 'true';
        button.setAttribute('aria-expanded', String(open));
        if (!motion) {
          panel.hidden = !open;
          return;
        }

        gsap.killTweensOf(panel);
        context.add(() => {
          if (open) {
            const height = panel.hidden ? 0 : panel.getBoundingClientRect().height;
            panel.hidden = false;
            gsap.fromTo(panel, { height }, {
              height: 'auto', duration: 0.9, ease: 'power3.out', onComplete: refresh,
            });
            gsap.fromTo(topics, { opacity: 0, y: 14 }, {
              opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
              stagger: 0.07, delay: 0.12, overwrite: true,
            });
          } else {
            gsap.to(panel, {
              height: 0, duration: 0.6, ease: 'power3.inOut',
              onComplete: () => {
                panel.hidden = true;
                panel.style.height = '';
                refresh();
              },
            });
          }
        });
      };

      button.addEventListener('click', toggle);
      return () => {
        button.removeEventListener('click', toggle);
        if (expanded === null) button.removeAttribute('aria-expanded');
        else button.setAttribute('aria-expanded', expanded);
        panel.hidden = hidden;
      };
    });

    return () => {
      window.clearTimeout(refreshTimer);
      context.revert();
      cleanups.forEach((cleanup) => cleanup?.());
    };
  }, 'useAccordion'), [section]);
}
