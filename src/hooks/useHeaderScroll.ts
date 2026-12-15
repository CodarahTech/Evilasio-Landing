import { useEffect } from 'react';
import { gsap, isMotionEnabled, prefersReducedMotion, safeEffect } from '../lib/motion';
import { getLenis, pushAnchorHistoryEntry, saveCurrentScrollAnchor } from './useLenis';

export function useHeaderScroll(): void {
  useEffect(() => safeEffect(() => {
    const header = document.querySelector<HTMLElement>('[data-header]');
    if (!header) return;

    const root = document.documentElement;
    const reduce = prefersReducedMotion();
    const motion = isMotionEnabled();

    let lastY = window.scrollY;
    let menuOpen = false;
    let ticking = false;
    let disposed = false;
    let rafId: number | null = null;
    let focusTimer: ReturnType<typeof setTimeout> | undefined;
    let menuCtx: gsap.Context | null = null;

    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 12);
      if (!menuOpen) {
        if (y > lastY + 3 && y > 240) header.classList.add('is-hidden');
        else if (y < lastY - 3 || y < 240) header.classList.remove('is-hidden');
      }
      lastY = y;
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (disposed) return;
        onScroll();
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    onScroll();

    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav a'));
    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`);
            });
          });
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );

      ['areas', 'atendimento', 'trajetoria', 'contato'].forEach((id) => {
        const s = document.getElementById(id);
        if (s && io) io.observe(s);
      });
    }

    const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
    const menu = document.querySelector<HTMLElement>('[data-menu]');
    const menuLabel = document.querySelector<HTMLElement>('[data-menu-label]');
    const outside = [
      document.querySelector<HTMLElement>('main'),
      document.querySelector<HTMLElement>('footer'),
      document.querySelector<HTMLElement>('.skip'),
    ];

    const setInert = (on: boolean) => {
      outside.forEach((el) => {
        if (!el) return;
        if (on) {
          el.setAttribute('inert', '');
          el.setAttribute('aria-hidden', 'true');
        } else {
          el.removeAttribute('inert');
          el.removeAttribute('aria-hidden');
        }
      });
    };

    const openMenu = () => {
      if (!menu || !toggle || !menuLabel) return;
      menuOpen = true;
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      menuLabel.textContent = 'Fechar';
      header.classList.add('is-menu-open');
      header.classList.remove('is-hidden');
      setInert(true);
      const lenis = getLenis();
      if (lenis) lenis.stop();
      else document.body.style.overflow = 'hidden';

      if (motion) {
        menuCtx?.revert();
        menuCtx = gsap.context(() => {
          gsap.killTweensOf(menu);
          gsap.fromTo(
            menu,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' },
          );
          gsap.fromTo(
            menu.querySelectorAll('.menu__in'),
            { yPercent: 115 },
            { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.35 },
          );
          const foot = menu.querySelector('.menu__foot');
          if (foot) {
            gsap.fromTo(
              foot,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.7 },
            );
          }
          const paths = menu.querySelectorAll('.orn path');
          if (paths.length > 0) {
            gsap.fromTo(
              paths,
              { strokeDasharray: '1 2', strokeDashoffset: 1.02 },
              { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', stagger: 0.03, delay: 0.5 },
            );
          }
        }, menu);
      }

      if (focusTimer !== undefined) clearTimeout(focusTimer);
      focusTimer = setTimeout(() => {
        const first = menu.querySelector<HTMLElement>('.menu__nav a');
        if (first) first.focus({ preventScroll: true });
      }, motion ? 450 : 0);
    };

    const closeMenu = (returnFocus = true, done?: () => void) => {
      if (!menu || !toggle || !menuLabel) return;
      menuOpen = false;
      toggle.setAttribute('aria-expanded', 'false');
      menuLabel.textContent = 'Menu';
      setInert(false);
      const lenis = getLenis();
      if (lenis) lenis.start();
      else document.body.style.overflow = '';

      const finish = () => {
        if (disposed) return;
        menu.hidden = true;
        header.classList.remove('is-menu-open');
        if (returnFocus) toggle.focus({ preventScroll: true });
        if (done) done();
      };

      if (motion) {
        gsap.killTweensOf(menu);
        gsap.to(menu, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.75,
          ease: 'expo.inOut',
          onComplete: finish,
        });
      } else {
        finish();
      }
    };

    const goTo = (hash: string) => {
      const toTop = hash === '#topo';
      const target = toTop ? document.body : document.querySelector<HTMLElement>(hash);
      if (!target) return;
      saveCurrentScrollAnchor();
      pushAnchorHistoryEntry(hash);
      const focusEl = toTop ? document.querySelector<HTMLElement>('#conteudo') : target;
      const lenis = getLenis();
      if (lenis && !reduce) {
        lenis.scrollTo(toTop ? 0 : target, {
          duration: 1.6,
          easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
        });
      } else {
        (toTop ? root : target).scrollIntoView({
          behavior: reduce ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      if (focusEl) focusEl.focus({ preventScroll: true });
    };

    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const a = target?.closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute('href');
      if (!hash || hash.length < 2) return;
      if (hash !== '#topo' && !document.querySelector(hash)) return;
      e.preventDefault();
      if (menuOpen) closeMenu(false, () => goTo(hash));
      else goTo(hash);
    };

    document.addEventListener('click', onDocumentClick);

    const onToggleClick = () => (menuOpen ? closeMenu() : openMenu());
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) closeMenu();
    };
    const mqDesktop = window.matchMedia('(min-width: 900px)');
    const onDesktopChange = (e: MediaQueryListEvent) => {
      if (e.matches && menuOpen) closeMenu(false);
    };

    if (toggle && menu) {
      toggle.addEventListener('click', onToggleClick);
      document.addEventListener('keydown', onKeyDown);
      mqDesktop.addEventListener('change', onDesktopChange);
    }

    return () => {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      if (io) io.disconnect();
      document.removeEventListener('click', onDocumentClick);
      if (toggle && menu) {
        toggle.removeEventListener('click', onToggleClick);
        document.removeEventListener('keydown', onKeyDown);
        mqDesktop.removeEventListener('change', onDesktopChange);
        gsap.killTweensOf(menu);
        menuCtx?.revert();
        menuCtx = null;
        menu.hidden = true;
        menu.style.removeProperty('clip-path');
        toggle.setAttribute('aria-expanded', 'false');
        if (menuLabel) menuLabel.textContent = 'Menu';
      }
      header.classList.remove('is-menu-open', 'is-scrolled', 'is-hidden');
      if (focusTimer !== undefined) clearTimeout(focusTimer);
      setInert(false);
      getLenis()?.start();
      document.body.style.overflow = '';
    };
  }, 'useHeaderScroll'), []);
}
