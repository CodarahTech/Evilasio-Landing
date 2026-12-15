import { useEffect, type RefObject } from 'react';
import {
  debounce,
  drawOn,
  ensureScrollTrigger,
  fallbackToStaticMotion,
  gsap,
  isMotionEnabled,
  ScrollTrigger,
  splitLines,
  type DebouncedFn,
  type SplitLinesResult,
} from '../lib/motion';

export function useHeroIntro(rootRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    if (!isMotionEnabled()) return;
    const root = rootRef.current;
    if (!root) return;

    let ctx: gsap.Context | null = null;
    try {
      ensureScrollTrigger();

      ctx = gsap.context(() => {
        const svg = root.querySelector('.orn');
        const stems = svg ? Array.from(svg.querySelectorAll('.orn-stem, .orn-frame')) : [];
        const leaves = svg ? Array.from(svg.querySelectorAll('.orn-leaf, .orn-fruit')) : [];
        const rivers = svg ? Array.from(svg.querySelectorAll('.orn-river')) : [];
        const grav = root.querySelector('.arch__gravura');
        const foto = root.querySelector('.arch__foto');
        const header = document.querySelector('[data-header]');

        const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
        if (stems.length) {
          tl.to(stems, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut', stagger: 0.12 }, 0);
        }
        if (leaves.length) {
          tl.to(leaves, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.out', stagger: 0.024 }, 0.35);
        }
        if (rivers.length) {
          tl.to(rivers, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.12 }, 0.5);
        }
        tl.to(root.querySelectorAll('.mask__in'), { y: 0, yPercent: 0, duration: 1.25, stagger: 0.12 }, 0.2);

        if (grav) {
          tl.fromTo(
            grav,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.out' },
            0.3,
          );
        }
        if (foto) {
          tl.fromTo(foto, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1.4, ease: 'power3.out' }, 1.25);
        }
        if (grav) {
          tl.to(grav, { opacity: 0, duration: 1.1, ease: 'power2.inOut' }, 1.35);
        }

        tl.fromTo(
          root.querySelectorAll('[data-hero-fade]'),
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, clearProps: 'transform' },
          1.55,
        );

        if (header) {
          tl.fromTo(
            header,
            { opacity: 0, y: -18 },
            { opacity: 1, y: 0, duration: 1.1, clearProps: 'transform' },
            1.7,
          );
        }

        root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
          const amt = parseFloat(el.dataset.parallax ?? '8') || 8;
          if (!el.parentElement) return;
          gsap.fromTo(
            el,
            { yPercent: -amt },
            {
              yPercent: amt,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });
      }, rootRef);

      (window as Window & { __motionReady?: boolean }).__motionReady = true;
    } catch (err) {
      console.error('[useHeroIntro]', err);
      ctx?.revert();
      fallbackToStaticMotion();
      return;
    }

    return () => {
      ctx?.revert();
    };
  }, [rootRef]);
}

export function useDestaqueReveal(
  rootRef: RefObject<HTMLElement | null>,
  wordsRef: RefObject<HTMLParagraphElement | null>,
): void {
  useEffect(() => {
    if (!isMotionEnabled()) return;
    const root = rootRef.current;
    const wordsEl = wordsRef.current;
    if (!root || !wordsEl) return;

    const originalHtml = wordsEl.innerHTML;
    let io: IntersectionObserver | null = null;
    const wordsCtx: { current: gsap.Context | null } = { current: null };
    let staticCtx: gsap.Context | null = null;

    try {
      ensureScrollTrigger();

      const words: HTMLSpanElement[] = [];
      const frag = document.createDocumentFragment();

      Array.from(wordsEl.childNodes).forEach((n) => {
        const italic = n.nodeType === Node.ELEMENT_NODE && (n as Element).tagName === 'EM';
        const text = n.textContent ?? '';
        text.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(' '));
            return;
          }
          const w = document.createElement('span');
          w.className = 'word';
          if (italic) {
            const em = document.createElement('em');
            em.textContent = part;
            w.appendChild(em);
          } else {
            w.textContent = part;
          }
          frag.appendChild(w);
          words.push(w);
        });
      });

      wordsEl.textContent = '';
      wordsEl.appendChild(frag);

      let built = false;
      const buildWords = () => {
        if (built) return;
        built = true;
        wordsCtx.current = gsap.context(() => {
          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: wordsEl, start: 'top 82%', end: 'bottom 42%', scrub: 0.6 },
          });
          words.forEach((w, i) => {
            tl.fromTo(w, { opacity: 0.2 }, { opacity: 1, duration: 1 }, i * 0.55);
            const em = w.querySelector('em');
            if (em) {
              tl.fromTo(em, { color: '#EEEBE3' }, { color: '#C9C77F', duration: 1.2 }, i * 0.55 + 0.4);
            }
          });
        }, rootRef);
      };

      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            buildWords();
            io?.disconnect();
          }
        },
        { rootMargin: '120% 0px 120% 0px' },
      );
      io.observe(wordsEl);

      staticCtx = gsap.context(() => {
        root.querySelectorAll('.orn').forEach((svg) => {
          const paths = Array.from(svg.querySelectorAll('path'));
          drawOn(paths);
          const lines = paths.filter((p) => p.classList.contains('orn-stem') || p.classList.contains('orn-river'));
          const leaves = paths.filter((p) => !lines.includes(p));
          const tl = gsap.timeline({ paused: true });
          if (lines.length) tl.to(lines, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.1 }, 0);
          if (leaves.length) tl.to(leaves, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.out', stagger: 0.03 }, 0.4);
          ScrollTrigger.create({
            trigger: svg,
            start: 'top 88%',
            once: true,
            onEnter: () => {
              tl.play();
            },
          });
        });

        root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
          const amt = parseFloat(el.dataset.parallax ?? '8') || 8;
          if (!el.parentElement) return;
          gsap.fromTo(
            el,
            { yPercent: -amt },
            {
              yPercent: amt,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });
      }, rootRef);
    } catch (err) {
      console.error('[useDestaqueReveal]', err);
      io?.disconnect();
      wordsCtx.current?.revert();
      staticCtx?.revert();
      wordsEl.innerHTML = originalHtml;
      fallbackToStaticMotion();
      return;
    }

    return () => {
      io?.disconnect();
      wordsCtx.current?.revert();
      staticCtx?.revert();
      wordsEl.innerHTML = originalHtml;
    };
  }, [rootRef, wordsRef]);
}

export function useRevealShared(): void {
  useEffect(() => {
    if (!isMotionEnabled()) return;

    let cancelled = false;
    let titlesInited = false;
    let fontsTimer: ReturnType<typeof setTimeout> | undefined;
    const titleCleanups: Array<() => void> = [];
    let ctx: gsap.Context | null = null;

    try {
      ensureScrollTrigger();

      ctx = gsap.context(() => {
        document.querySelectorAll('.orn').forEach((svg) => {
          if (
            svg.closest('.hero') ||
            svg.closest('.menu') ||
            svg.closest('.destaque') ||
            svg.closest('.timeline__rio')
          ) {
            return;
          }
          const paths = Array.from(svg.querySelectorAll('path'));
          drawOn(paths);
          const lines = paths.filter((p) => p.classList.contains('orn-stem') || p.classList.contains('orn-river'));
          const leaves = paths.filter((p) => !lines.includes(p));
          const tl = gsap.timeline({ paused: true });
          if (lines.length) tl.to(lines, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.1 }, 0);
          if (leaves.length) tl.to(leaves, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.out', stagger: 0.03 }, 0.4);
          ScrollTrigger.create({
            trigger: svg,
            start: 'top 88%',
            once: true,
            onEnter: () => {
              tl.play();
            },
          });
        });

        const rules = Array.from(document.querySelectorAll('.area__rule'));
        if (rules.length) {
          gsap.set(rules, { scaleX: 0 });
          ScrollTrigger.batch(rules, {
            start: 'top 92%',
            once: true,
            onEnter: (batch) => gsap.to(batch, { scaleX: 1, duration: 1.4, ease: 'expo.out', stagger: 0.12 }),
          });
        }

        document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
          if (el.closest('.hero') || el.closest('.destaque') || !el.parentElement) return;
          const amt = parseFloat(el.dataset.parallax ?? '8') || 8;
          gsap.fromTo(
            el,
            { yPercent: -amt },
            {
              yPercent: amt,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });
      });

      const initTitles = () => {
        if (cancelled || titlesInited) return;
        titlesInited = true;
        if (fontsTimer !== undefined) {
          clearTimeout(fontsTimer);
          fontsTimer = undefined;
        }
        try {
          document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
            let split: SplitLinesResult = splitLines(el);
            let done = false;
            let titleTween: gsap.core.Tween | null = null;
            gsap.set(split.inners, { yPercent: 112 });
            el.classList.add('is-split-ready');

            const st = ScrollTrigger.create({
              trigger: el,
              start: 'top 86%',
              once: true,
              onEnter: () => {
                done = true;
                titleTween = gsap.to(split.inners, {
                  yPercent: 0,
                  duration: 1.25,
                  ease: 'expo.out',
                  stagger: 0.12,
                  onComplete: () => split.revert(),
                });
              },
            });

            let w = window.innerWidth;
            const onResize: DebouncedFn<() => void> = debounce(() => {
              if (done || window.innerWidth === w) return;
              w = window.innerWidth;
              split.revert();
              split = splitLines(el);
              gsap.set(split.inners, { yPercent: 112 });
              st.refresh();
            }, 200);
            window.addEventListener('resize', onResize);

            titleCleanups.push(() => {
              onResize.cancel();
              window.removeEventListener('resize', onResize);
              titleTween?.kill();
              st.kill();
              split.revert();
              el.classList.remove('is-split-ready');
            });
          });
          ScrollTrigger.refresh();
        } catch (err) {
          console.error('[useRevealShared:initTitles]', err);
          fallbackToStaticMotion();
        }
      };

      fontsTimer = setTimeout(initTitles, 2000);
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      void fontsReady.then(initTitles);
    } catch (err) {
      console.error('[useRevealShared]', err);
      if (fontsTimer !== undefined) clearTimeout(fontsTimer);
      titleCleanups.forEach((fn) => fn());
      ctx?.revert();
      fallbackToStaticMotion();
      return;
    }

    return () => {
      cancelled = true;
      if (fontsTimer !== undefined) clearTimeout(fontsTimer);
      titleCleanups.forEach((fn) => fn());
      ctx?.revert();
    };
  }, []);
}
