import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let pluginRegistered = false;

export function ensureScrollTrigger(): void {
  if (typeof window === 'undefined' || pluginRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  pluginRegistered = true;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

export function isMotionEnabled(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('motion') && !prefersReducedMotion();
}

export function fallbackToStaticMotion(): void {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.remove('motion');
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    el.classList.add('is-split-ready');
  });
}

export function safeEffect(
  setup: () => void | (() => void),
  label = 'effect',
): () => void {
  try {
    const cleanup = setup();
    return typeof cleanup === 'function' ? cleanup : () => {};
  } catch (err) {
    console.error(`[${label}]`, err);
    fallbackToStaticMotion();
    return () => {};
  }
}

export interface DebouncedFn<T extends (...args: never[]) => void> {
  (...args: Parameters<T>): void;
  cancel: () => void;
}

export function debounce<T extends (...args: never[]) => void>(fn: T, ms = 150): DebouncedFn<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const debounced = (...args: Parameters<T>) => {
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
  debounced.cancel = () => {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
  };
  return debounced;
}

export function drawOn(paths: Element[]): void {
  gsap.set(paths, { strokeDasharray: '1 2', strokeDashoffset: 1.02 });
}

export interface SplitLinesResult {
  inners: HTMLElement[];
  revert: () => void;
}

export function splitLines(el: HTMLElement): SplitLinesResult {
  const original = el.innerHTML;
  const words: HTMLSpanElement[] = [];
  const frag = document.createDocumentFragment();

  const walk = (node: Node, italic: boolean) => {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        const text = n.textContent ?? '';
        text.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(' '));
            return;
          }
          const w = document.createElement('span');
          w.style.display = 'inline-block';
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
      } else if (n.nodeType === Node.ELEMENT_NODE) {
        walk(n, italic || (n as Element).tagName === 'EM');
      }
    });
  };

  walk(el, false);
  el.textContent = '';
  el.appendChild(frag);

  const lines: HTMLSpanElement[][] = [];
  let top: number | null = null;
  words.forEach((w) => {
    const t = w.offsetTop;
    if (top === null || Math.abs(t - top) > 6) {
      lines.push([]);
      top = t;
    }
    const lastLine = lines[lines.length - 1];
    if (lastLine) lastLine.push(w);
  });

  el.textContent = '';
  const inners = lines.map((ws) => {
    const line = document.createElement('span');
    line.className = 'split-line';
    const inner = document.createElement('span');
    inner.className = 'split-line__in';
    ws.forEach((w, i) => {
      if (i > 0) inner.appendChild(document.createTextNode(' '));
      inner.appendChild(w);
    });
    line.appendChild(inner);
    el.appendChild(line);
    return inner;
  });

  return {
    inners,
    revert: () => {
      el.innerHTML = original;
    },
  };
}

export { gsap, ScrollTrigger };
