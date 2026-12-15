import { useEffect, type RefObject } from 'react';
import { drawOn, ensureScrollTrigger, gsap, isMotionEnabled, safeEffect, ScrollTrigger } from '../lib/motion';

function initReveals(root: HTMLElement) {
  const elements = Array.from(root.querySelectorAll('[data-reveal]:not(.tl-item)'));
  if (!elements.length) return;

  const context = gsap.context(() => {
    gsap.set(elements, { opacity: 0, y: 28 });
    ScrollTrigger.batch(elements, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) => {
        context.add(() => {
          gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.1, overwrite: true });
        });
      },
    });
  }, root);
  return () => context.revert();
}

function initSteps(root: HTMLElement, motion: boolean) {
  const steps = root.querySelector<HTMLElement>('[data-steps]');
  const track = steps?.querySelector<HTMLElement>('.steps__track');
  const line = steps?.querySelector<HTMLElement>('[data-steps-line]');
  const numbers = Array.from(steps?.querySelectorAll('.step__num') ?? []);
  const first = numbers[0];
  const last = numbers.at(-1);
  if (!steps || !track || !line || !first || !last || first === last) return;

  let vertical = false;
  const state = { progress: 0 };
  const applyProgress = () => {
    const scale = vertical ? 'scaleY' : 'scaleX';
    line.style.transform = `${scale}(${state.progress})`;
    numbers.forEach((number, index) => {
      number.classList.toggle('is-lit', state.progress >= index / (numbers.length - 1) - 0.002);
    });
  };

  const layout = () => {
    const bounds = steps.getBoundingClientRect();
    const start = first.getBoundingClientRect();
    const end = last.getBoundingClientRect();
    const x = start.left + start.width / 2;
    const y = start.top + start.height / 2;
    const width = end.left + end.width / 2 - x;
    const height = end.top + end.height / 2 - y;
    vertical = Math.abs(width) < 4;
    Object.assign(track.style, {
      left: `${x - bounds.left}px`,
      top: `${y - bounds.top}px`,
      width: vertical ? '1px' : `${width}px`,
      height: vertical ? `${height}px` : '1px',
    });
    if (motion) applyProgress();
  };

  const context = gsap.context(() => {
    layout();
    if (motion) {
      gsap.to(state, {
        progress: 1,
        ease: 'none',
        onUpdate: applyProgress,
        scrollTrigger: { trigger: steps, start: 'top 72%', end: 'bottom 62%', scrub: 0.8, onRefresh: layout },
      });
    }
  }, root);

  const observer = new ResizeObserver(layout);
  observer.observe(steps);
  observer.observe(first);
  window.addEventListener('resize', layout);
  let active = true;
  void document.fonts.ready.then(() => {
    if (!active) return;
    layout();
    if (motion) ScrollTrigger.refresh();
  });

  return () => {
    active = false;
    observer.disconnect();
    window.removeEventListener('resize', layout);
    context.revert();
    ['left', 'top', 'width', 'height'].forEach((property) => track.style.removeProperty(property));
    line.style.removeProperty('transform');
    numbers.forEach((number) => number.classList.remove('is-lit'));
  };
}

function initTimeline(root: HTMLElement) {
  const pin = root.querySelector('[data-pin]');
  const track = root.querySelector('[data-pin-track]');
  const viewport = root.querySelector('[data-pin-viewport]');
  const engraving = root.querySelector('[data-pin-gravura]');
  const progress = root.querySelector('[data-pin-progress]');
  if (!pin || !track || !viewport || !engraving || !progress) return;

  const items = Array.from(track.querySelectorAll('.tl-item'));
  const media = gsap.matchMedia();
  media.add({
    desktop: '(min-width: 1024px) and (min-height: 600px)',
    mobile: '(max-width: 1023px), (max-height: 599px)',
  }, (context) => {
    if (!context.conditions?.desktop) {
      gsap.set(items, { opacity: 0, y: 28 });
      ScrollTrigger.batch(items, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          context.add(() => {
            gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08 });
          });
        },
      });
      return;
    }

    const river = Array.from(track.querySelectorAll('.timeline__rio path'));
    drawOn(river);
    gsap.set(items, { opacity: 0, y: 40 });
    const shown = new Set<Element>();
    const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
    const check = () => {
      const bounds = viewport.getBoundingClientRect();
      items.forEach((item) => {
        const { left, top } = item.getBoundingClientRect();
        const visible = left < bounds.right - bounds.width * 0.1 && top < window.innerHeight * 0.88;
        if (visible && !shown.has(item)) {
          shown.add(item);
          context.add(() => {
            gsap.to(item, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', overwrite: true });
          });
        } else if (!visible && shown.has(item) && left > bounds.right) {
          shown.delete(item);
          context.add(() => {
            gsap.to(item, { opacity: 0, y: 40, duration: 0.5, ease: 'power2.in', overwrite: true });
          });
        }
      });
    };

    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: pin,
        start: 'top top',
        end: () => '+=' + (distance() + window.innerHeight * 0.5),
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })
      .to(track, { x: () => -distance(), duration: 1 }, 0)
      .fromTo(engraving, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8 }, 0.08)
      .fromTo(river, { strokeDashoffset: () => 1 - Math.min(1, (viewport.clientWidth * 0.85) / track.scrollWidth) }, { strokeDashoffset: 0, duration: 1 }, 0)
      .fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);

    let near = false;
    const tick = () => {
      if (near) check();
    };
    ScrollTrigger.create({
      trigger: root,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (trigger) => { near = trigger.isActive; },
      onRefresh: check,
    });
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, root);

  return () => media.revert();
}

export function useRevealContent(section: RefObject<HTMLElement | null>, mode: 'reveals' | 'steps' | 'timeline') {
  useEffect(() => safeEffect(() => {
    const root = section.current;
    if (!root) return;

    const motion = isMotionEnabled();
    if (motion) ensureScrollTrigger();
    if (mode === 'steps') return initSteps(root, motion);
    if (!motion) return;

    const revertReveals = initReveals(root);
    const revertTimeline = mode === 'timeline' ? initTimeline(root) : undefined;
    return () => {
      revertTimeline?.();
      revertReveals?.();
    };
  }, 'useRevealContent'), [mode, section]);
}
