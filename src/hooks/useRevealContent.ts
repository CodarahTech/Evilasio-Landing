import { useEffect, type RefObject } from 'react';
import { ensureScrollTrigger, gsap, isMotionEnabled, safeEffect, ScrollTrigger } from '../lib/motion';

function initReveals(root: HTMLElement) {
  const elements = Array.from(root.querySelectorAll('[data-reveal]'));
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

function initTimeline(root: HTMLElement, motion: boolean) {
  const entries = root.querySelectorAll('.tl-item');
  const markers = gsap.context(() => {
    entries.forEach((entry) => {
      ScrollTrigger.create({
        trigger: entry,
        start: 'top 68%',
        onEnter: () => entry.classList.add('is-lit'),
        onLeaveBack: () => entry.classList.remove('is-lit'),
        onRefresh: (trigger) => {
          entry.classList.toggle('is-lit', trigger.scroll() >= trigger.start);
        },
      });
    });
  }, root);

  const engraving = root.querySelector('[data-journey-engraving]');
  const story = root.querySelector('.trajetoria__story');
  const media = gsap.matchMedia();
  if (motion && engraving && story) {
    media.add('(min-width: 900px) and (min-height: 640px)', () => {
      gsap.fromTo(engraving, { opacity: 1 }, {
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: story, start: 'top 80%', once: true },
      });
    }, root);
  }

  return () => {
    media.revert();
    markers.revert();
    entries.forEach((entry) => entry.classList.remove('is-lit'));
  };
}

export function useRevealContent(section: RefObject<HTMLElement | null>, mode: 'reveals' | 'steps' | 'timeline') {
  useEffect(() => safeEffect(() => {
    const root = section.current;
    if (!root) return;

    const motion = isMotionEnabled();
    if (motion || mode === 'timeline') ensureScrollTrigger();
    if (mode === 'steps') return initSteps(root, motion);

    const revertReveals = motion ? initReveals(root) : undefined;
    const revertTimeline = mode === 'timeline' ? initTimeline(root, motion) : undefined;
    return () => {
      revertTimeline?.();
      revertReveals?.();
    };
  }, 'useRevealContent'), [mode, section]);
}
