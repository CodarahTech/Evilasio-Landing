import { useEffect } from 'react';
import { gsap, isFinePointer, isMotionEnabled, safeEffect } from '../lib/motion';

function rollify(el: HTMLElement): () => void {
  const original = el.textContent ?? '';
  const text = original.trim();
  if (!text || el.querySelector('.roll')) return () => {};

  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = text;

  const roll = document.createElement('span');
  roll.className = 'roll';
  roll.setAttribute('aria-hidden', 'true');

  Array.from(text).forEach((ch, i) => {
    const c = document.createElement('span');
    c.className = 'roll__c';
    c.style.setProperty('--i', String(i));
    c.textContent = ch;
    roll.appendChild(c);
  });

  el.textContent = '';
  el.append(sr, roll);

  return () => {
    el.textContent = original;
  };
}

export function useInteractive(): void {
  useEffect(() => safeEffect(() => {
    let disposed = false;
    const cleanups: Array<() => void> = [];
    const motion = isMotionEnabled();
    const fine = isFinePointer();

    if (motion) {
      document.querySelectorAll<HTMLElement>('[data-roll]').forEach((el) => {
        cleanups.push(rollify(el));
      });
    }

    if (motion && fine) {
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const qx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
        const qy = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
        const clamp = gsap.utils.clamp(-1, 1);

        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          qx(clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 6);
          qy(clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 6);
        };

        const onLeave = () => {
          qx(0);
          qy(0);
        };

        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);

        cleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
          gsap.killTweensOf(el);
          gsap.set(el, { clearProps: 'x,y' });
        });
      });
    }

    document.querySelectorAll<HTMLElement>('[data-copy]').forEach((btn) => {
      const label = btn.querySelector<HTMLElement>('[data-copy-label]');
      const status = btn.parentElement?.querySelector<HTMLElement>('[data-copy-status]') ?? null;
      let timer: ReturnType<typeof setTimeout> | undefined;

      const onClick = async () => {
        const value = btn.dataset.copy ?? '';
        if (!value) return;
        let ok = false;
        try {
          await navigator.clipboard.writeText(value);
          ok = true;
        } catch {
          if (disposed) return;
          const ta = document.createElement('textarea');
          ta.value = value;
          ta.setAttribute('readonly', '');
          ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
          document.body.appendChild(ta);
          ta.select();
          try {
            ok = document.execCommand('copy');
          } catch {
            ok = false;
          }
          ta.remove();
        }
        if (!ok || disposed) return;
        if (label) label.textContent = 'E-mail copiado';
        btn.classList.add('is-done');
        if (status) status.textContent = 'E-mail copiado';
        if (timer !== undefined) clearTimeout(timer);
        timer = setTimeout(() => {
          if (label) label.textContent = 'Copiar e-mail';
          btn.classList.remove('is-done');
          if (status) status.textContent = '';
        }, 2000);
      };

      btn.addEventListener('click', onClick);
      cleanups.push(() => {
        btn.removeEventListener('click', onClick);
        if (timer !== undefined) clearTimeout(timer);
        if (label) label.textContent = 'Copiar e-mail';
        btn.classList.remove('is-done');
        if (status) status.textContent = '';
      });
    });

    return () => {
      disposed = true;
      cleanups.forEach((fn) => fn());
    };
  }, 'useInteractive'), []);
}
