/* ==========================================================================
   Raimundo Evilásio Lima dos Santos · Advocacia — interações e motion
   - Sem JS: tudo legível no estado final (o CSS padrão é o estado final).
   - prefers-reduced-motion: sem Lenis e sem animações; só o comportamento
     funcional (menu, acordeão, copiar e-mail, cabeçalho).
   - Com motion: GSAP + ScrollTrigger + Lenis.
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HAS_LIBS = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const MOTION = root.classList.contains('motion') && !REDUCE && HAS_LIBS;
  const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  window.__motionReady = true;
  if (!MOTION) root.classList.remove('motion');
  if (MOTION) gsap.registerPlugin(ScrollTrigger);

  const fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
  const debounce = (fn, ms = 150) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  const refresh = debounce(() => MOTION && ScrollTrigger.refresh(), 80);

  let lenis = null;

  /* ------------------------------------------------------------------
     Scroll suave (Lenis) sincronizado com o ScrollTrigger
     ------------------------------------------------------------------ */
  if (MOTION && typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* ------------------------------------------------------------------
     Texto que rola no hover (duas camadas: sobe uma, entra a cópia)
     ------------------------------------------------------------------ */
  function rollify(el) {
    const text = el.textContent.trim();
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = text;
    const roll = document.createElement('span');
    roll.className = 'roll';
    roll.setAttribute('aria-hidden', 'true');
    Array.from(text).forEach((ch, i) => {
      const c = document.createElement('span');
      c.className = 'roll__c';
      c.style.setProperty('--i', i);
      c.textContent = ch;
      roll.appendChild(c);
    });
    el.textContent = '';
    el.append(sr, roll);
  }
  if (MOTION) $$('[data-roll]').forEach(rollify);

  /* ------------------------------------------------------------------
     Cabeçalho: translúcido ao rolar, some descendo, volta subindo
     ------------------------------------------------------------------ */
  const header = $('[data-header]');
  let lastY = window.scrollY;
  let menuOpen = false;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 12);
    if (!menuOpen) {
      if (y > lastY + 3 && y > 240) header.classList.add('is-hidden');
      else if (y < lastY - 3 || y < 240) header.classList.remove('is-hidden');
    }
    lastY = y;
  }
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  onScroll();

  // link ativo no menu conforme a seção visível
  const navLinks = $$('.site-nav a');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['areas', 'atendimento', 'trajetoria', 'contato'].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ------------------------------------------------------------------
     Navegação por âncoras (Lenis quando houver) + foco acessível
     ------------------------------------------------------------------ */
  function goTo(hash) {
    const toTop = hash === '#topo';
    const target = toTop ? document.body : document.querySelector(hash);
    if (!target) return;
    const focusEl = toTop ? $('#conteudo') : target;
    if (lenis) {
      lenis.scrollTo(toTop ? 0 : target, { duration: 1.6, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) });
    } else {
      (toTop ? root : target).scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'start' });
    }
    if (focusEl) focusEl.focus({ preventScroll: true });
    if (history.pushState) history.pushState(null, '', hash);
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    if (hash.length < 2) return;
    if (hash !== '#topo' && !document.querySelector(hash)) return;
    e.preventDefault();
    if (menuOpen) closeMenu(false, () => goTo(hash));
    else goTo(hash);
  });

  /* ------------------------------------------------------------------
     Menu mobile em tela cheia
     ------------------------------------------------------------------ */
  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-menu]');
  const menuLabel = $('[data-menu-label]');
  const outside = [$('main'), $('footer'), $('.skip')];

  function setInert(on) {
    outside.forEach((el) => {
      if (!el) return;
      if (on) { el.setAttribute('inert', ''); el.setAttribute('aria-hidden', 'true'); }
      else { el.removeAttribute('inert'); el.removeAttribute('aria-hidden'); }
    });
  }

  function openMenu() {
    menuOpen = true;
    menu.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    menuLabel.textContent = 'Fechar';
    header.classList.add('is-menu-open');
    header.classList.remove('is-hidden');
    setInert(true);
    if (lenis) lenis.stop(); else document.body.style.overflow = 'hidden';

    if (MOTION) {
      gsap.killTweensOf(menu);
      gsap.fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' });
      gsap.fromTo($$('.menu__in', menu), { yPercent: 115 }, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.35 });
      gsap.fromTo($('.menu__foot', menu), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.7 });
      const paths = $$('.orn path', menu);
      gsap.fromTo(paths, { strokeDasharray: '1 2', strokeDashoffset: 1.02 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', stagger: 0.03, delay: 0.5 });
    }
    setTimeout(() => { const first = $('.menu__nav a', menu); if (first) first.focus({ preventScroll: true }); }, MOTION ? 450 : 0);
  }

  function closeMenu(returnFocus = true, done) {
    menuOpen = false;
    toggle.setAttribute('aria-expanded', 'false');
    menuLabel.textContent = 'Menu';
    setInert(false);
    if (lenis) lenis.start(); else document.body.style.overflow = '';
    const finish = () => {
      menu.hidden = true;
      header.classList.remove('is-menu-open');
      if (returnFocus) toggle.focus({ preventScroll: true });
      if (done) done();
    };
    if (MOTION) {
      gsap.killTweensOf(menu);
      gsap.to(menu, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.75, ease: 'expo.inOut', onComplete: finish });
    } else finish();
  }

  if (toggle && menu) {
    toggle.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen) closeMenu(); });
    window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => { if (e.matches && menuOpen) closeMenu(false); });
  }

  /* ------------------------------------------------------------------
     Acordeão das áreas
     ------------------------------------------------------------------ */
  $$('[data-accordion]').forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.setAttribute('aria-expanded', 'false');
    panel.hidden = true;

    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      if (!MOTION) { panel.hidden = !open; return; }

      gsap.killTweensOf(panel);
      if (open) {
        panel.hidden = false;
        gsap.fromTo(panel, { height: 0 }, { height: 'auto', duration: 0.9, ease: 'power3.out', onComplete: refresh });
        gsap.fromTo($$('li', panel), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.07, delay: 0.12 });
      } else {
        gsap.to(panel, {
          height: 0, duration: 0.6, ease: 'power3.inOut',
          onComplete: () => { panel.hidden = true; gsap.set(panel, { clearProps: 'height' }); refresh(); },
        });
      }
    });
  });

  /* ------------------------------------------------------------------
     Copiar e-mail
     ------------------------------------------------------------------ */
  $$('[data-copy]').forEach((btn) => {
    const label = $('[data-copy-label]', btn);
    const status = btn.parentElement.querySelector('[data-copy-status]');
    let timer;
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      let ok = false;
      try {
        await navigator.clipboard.writeText(value);
        ok = true;
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand('copy'); } catch (__) { ok = false; }
        ta.remove();
      }
      if (!ok) return;
      label.textContent = 'E-mail copiado';
      btn.classList.add('is-done');
      if (status) status.textContent = 'E-mail copiado';
      clearTimeout(timer);
      timer = setTimeout(() => {
        label.textContent = 'Copiar e-mail';
        btn.classList.remove('is-done');
        if (status) status.textContent = '';
      }, 2000);
    });
  });

  /* ------------------------------------------------------------------
     Passos: trilho entre o 1º e o 4º número (horizontal ou vertical)
     ------------------------------------------------------------------ */
  const steps = $('[data-steps]');
  const stepsTrack = steps && $('.steps__track', steps);
  const stepsLine = steps && $('[data-steps-line]', steps);
  const stepNums = steps ? $$('.step__num', steps) : [];
  let stepsVertical = false;

  function layoutSteps() {
    if (!steps || stepNums.length < 2) return;
    const r = steps.getBoundingClientRect();
    const a = stepNums[0].getBoundingClientRect();
    const b = stepNums[stepNums.length - 1].getBoundingClientRect();
    const ax = a.left + a.width / 2 - r.left, ay = a.top + a.height / 2 - r.top;
    const bx = b.left + b.width / 2 - r.left, by = b.top + b.height / 2 - r.top;
    stepsVertical = Math.abs(bx - ax) < 4;
    Object.assign(stepsTrack.style, stepsVertical
      ? { left: ax + 'px', top: ay + 'px', width: '1px', height: (by - ay) + 'px' }
      : { left: ax + 'px', top: ay + 'px', width: (bx - ax) + 'px', height: '1px' });
  }

  /* ------------------------------------------------------------------
     Wordmark do rodapé: cada linha ocupa a largura exata
     ------------------------------------------------------------------ */
  const fitLines = $$('[data-fit]');
  function fitFooter() {
    fitLines.forEach((line) => {
      const box = line.parentElement.clientWidth;
      line.style.fontSize = '100px';
      line.style.width = 'max-content';
      const w = line.getBoundingClientRect().width;
      line.style.width = '';
      if (w > 0) line.style.fontSize = (100 * box / w) * 0.985 + 'px';
    });
  }

  /* ------------------------------------------------------------------
     Lente de gravura (só com mouse): círculo mostra a gravura sobre a foto
     ------------------------------------------------------------------ */
  function initLens() {
    const fig = $('[data-lens]');
    const layer = $('[data-lens-layer]');
    const ring = $('[data-lens-ring]');
    if (!fig || !layer || !FINE) return;
    const RADIUS = 90;
    const ease = MOTION ? 0.18 : 1;
    const cur = { x: 0, y: 0, r: 0 };
    const tgt = { x: 0, y: 0, r: 0 };
    let raf = null;

    const draw = () => {
      cur.x += (tgt.x - cur.x) * ease;
      cur.y += (tgt.y - cur.y) * ease;
      cur.r += (tgt.r - cur.r) * (MOTION ? 0.14 : 1);
      layer.style.clipPath = `circle(${cur.r.toFixed(1)}px at ${cur.x.toFixed(1)}px ${cur.y.toFixed(1)}px)`;
      ring.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0) scale(${0.6 + 0.4 * (cur.r / RADIUS)})`;
      ring.style.opacity = String(Math.min(1, cur.r / RADIUS));
      const settled = Math.abs(tgt.x - cur.x) < 0.1 && Math.abs(tgt.y - cur.y) < 0.1 && Math.abs(tgt.r - cur.r) < 0.1;
      raf = settled ? null : requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const local = (e) => { const r = fig.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };

    fig.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      const p = local(e);
      cur.x = tgt.x = p.x; cur.y = tgt.y = p.y;
      tgt.r = RADIUS; kick();
    });
    fig.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const p = local(e);
      tgt.x = p.x; tgt.y = p.y; tgt.r = RADIUS; kick();
    });
    fig.addEventListener('pointerleave', () => { tgt.r = 0; kick(); });
  }
  initLens();

  /* ==================================================================
     DAQUI PARA BAIXO: SÓ COM MOTION
     ================================================================== */
  if (!MOTION) {
    layoutSteps();
    fontsReady.then(() => { fitFooter(); layoutSteps(); });
    window.addEventListener('resize', debounce(() => { fitFooter(); layoutSteps(); }));
    return;
  }

  /* ---------- utilitários de motion ---------- */
  const drawOn = (paths) => gsap.set(paths, { strokeDasharray: '1 2', strokeDashoffset: 1.02 });

  // divide um título em linhas (preservando <em>) e devolve as linhas internas
  function splitLines(el) {
    const original = el.innerHTML;
    const words = [];
    const frag = document.createDocumentFragment();
    const walk = (node, italic) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span');
            w.style.display = 'inline-block';
            if (italic) { const em = document.createElement('em'); em.textContent = part; w.appendChild(em); }
            else w.textContent = part;
            frag.appendChild(w);
            words.push(w);
          });
        } else if (n.nodeType === 1) walk(n, italic || n.tagName === 'EM');
      });
    };
    walk(el, false);
    el.textContent = '';
    el.appendChild(frag);

    const lines = [];
    let top = null;
    words.forEach((w) => {
      const t = w.offsetTop;
      if (top === null || Math.abs(t - top) > 6) { lines.push([]); top = t; }
      lines[lines.length - 1].push(w);
    });
    el.textContent = '';
    const inners = lines.map((ws) => {
      const line = document.createElement('span');
      line.className = 'split-line';
      const inner = document.createElement('span');
      inner.className = 'split-line__in';
      ws.forEach((w, i) => { if (i) inner.appendChild(document.createTextNode(' ')); inner.appendChild(w); });
      line.appendChild(inner);
      el.appendChild(line);
      return inner;
    });
    return { inners, revert: () => { el.innerHTML = original; } };
  }

  /* ------------------------------------------------------------------
     1. Carregamento do hero (~2.4s orquestrados)
     ------------------------------------------------------------------ */
  (function heroIntro() {
    const svg = $('.hero .orn');
    const stems = svg ? $$('.orn-stem, .orn-frame', svg) : [];
    const leaves = svg ? $$('.orn-leaf, .orn-fruit', svg) : [];
    const rivers = svg ? $$('.orn-river', svg) : [];
    const grav = $('.arch__gravura');
    const foto = $('.arch__foto');

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
    // a. ramos de seringueira se desenham
    tl.to(stems, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut', stagger: 0.12 }, 0)
      .to(leaves, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.out', stagger: 0.024 }, 0.35)
      .to(rivers, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.12 }, 0.5)
    // b. linhas do H1 sobem de dentro da máscara
      .to('.hero .mask__in', { y: 0, yPercent: 0, duration: 1.25, stagger: 0.12 }, 0.2)
    // c. gravura aparece de cima para baixo dentro do arco
      .fromTo(grav, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.out' }, 0.3)
    // d. foto real surge por baixo enquanto a gravura se dissolve
      .fromTo(foto, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1.4, ease: 'power3.out' }, 1.25)
      .to(grav, { opacity: 0, duration: 1.1, ease: 'power2.inOut' }, 1.35)
    // e. texto, botões e cabeçalho por último
      .fromTo('[data-hero-fade]', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, clearProps: 'transform' }, 1.55)
      .fromTo(header, { opacity: 0, y: -18 }, { opacity: 1, y: 0, duration: 1.1, clearProps: 'transform' }, 1.7);
  })();

  /* ------------------------------------------------------------------
     4. Botões magnéticos (máx. 6px) — só mouse
     ------------------------------------------------------------------ */
  if (FINE) {
    $$('[data-magnetic]').forEach((el) => {
      const qx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
      const qy = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
      const clamp = gsap.utils.clamp(-1, 1);
      el.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = el.getBoundingClientRect();
        qx(clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 6);
        qy(clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 6);
      });
      el.addEventListener('pointerleave', () => { qx(0); qy(0); });
    });
  }

  /* ------------------------------------------------------------------
     14. Ponto oliva que acompanha o cursor (cursor normal mantido)
     ------------------------------------------------------------------ */
  if (FINE) {
    const dot = $('[data-cursor]');
    const qx = gsap.quickTo(dot, 'x', { duration: 0.35, ease: 'power3' });
    const qy = gsap.quickTo(dot, 'y', { duration: 0.35, ease: 'power3' });
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      dot.classList.add('is-on');
      qx(e.clientX); qy(e.clientY);
      dot.classList.toggle('is-link', !!e.target.closest('a, button'));
    }, { passive: true });
    document.addEventListener('pointerleave', () => dot.classList.remove('is-on'));
  }

  /* ------------------------------------------------------------------
     5. Faixa em loop: velocidade e direção seguem a rolagem; pausa no hover
     ------------------------------------------------------------------ */
  (function marquee() {
    const wrap = $('[data-marquee]');
    const track = $('[data-marquee-track]');
    if (!wrap || !track) return;
    const group = $('.faixa__group', track);
    let gw = 0, x = 0, dir = -1, boost = 0, hover = { f: 1 }, active = false;
    const BASE = 70; // px/s

    function build() {
      $$('.faixa__group[aria-hidden]', track).forEach((g) => g.remove());
      gw = group.getBoundingClientRect().width;
      if (!gw) return;
      const needed = Math.ceil((window.innerWidth * 1.5) / gw) + 1;
      for (let i = 0; i < needed; i++) {
        const c = group.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        track.appendChild(c);
      }
    }
    build();
    fontsReady.then(build);
    window.addEventListener('resize', debounce(build, 200));

    ScrollTrigger.create({
      trigger: wrap, start: 'top bottom', end: 'bottom top',
      onToggle: (self) => { active = self.isActive; },
      onUpdate: (self) => {
        const v = self.getVelocity();
        if (Math.abs(v) > 20) dir = v > 0 ? -1 : 1;
        boost = Math.min(5, Math.abs(v) / 400);
      },
    });
    wrap.addEventListener('pointerenter', () => gsap.to(hover, { f: 0, duration: 0.8, ease: 'power3.out' }));
    wrap.addEventListener('pointerleave', () => gsap.to(hover, { f: 1, duration: 0.8, ease: 'power3.out' }));

    gsap.ticker.add((time, dt) => {
      if (!active || !gw) return;
      boost += (0 - boost) * 0.05;
      x += dir * BASE * (1 + boost) * hover.f * (dt / 1000);
      x = ((x % gw) - gw) % gw; // mantém em (-gw, 0]
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    });
  })();

  /* ------------------------------------------------------------------
     6. Títulos de seção: linha a linha por máscara
     ------------------------------------------------------------------ */
  function initTitles() {
    $$('[data-split]').forEach((el) => {
      let split = splitLines(el);
      let done = false;
      gsap.set(split.inners, { yPercent: 112 });
      const st = ScrollTrigger.create({
        trigger: el, start: 'top 86%', once: true,
        onEnter: () => {
          done = true;
          gsap.to(split.inners, {
            yPercent: 0, duration: 1.25, ease: 'expo.out', stagger: 0.12,
            onComplete: () => split.revert(),
          });
        },
      });
      // se a largura mudar antes da revelação, refaz as linhas
      let w = window.innerWidth;
      window.addEventListener('resize', debounce(() => {
        if (done || window.innerWidth === w) return;
        w = window.innerWidth;
        split.revert();
        split = splitLines(el);
        gsap.set(split.inners, { yPercent: 112 });
        st.refresh();
      }, 200));
    });
  }

  /* ------------------------------------------------------------------
     Revelações simples (parágrafos, canais, etc.)
     ------------------------------------------------------------------ */
  function initReveals() {
    const els = $$('[data-reveal]').filter((el) => !el.classList.contains('tl-item'));
    gsap.set(els, { opacity: 0, y: 28 });
    ScrollTrigger.batch(els, {
      start: 'top 90%', once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.1, overwrite: true }),
    });
  }

  /* ------------------------------------------------------------------
     Ornamentos fora do hero: desenham ao entrar
     ------------------------------------------------------------------ */
  function initOrnaments() {
    $$('.orn').filter((s) => !s.closest('.hero') && !s.closest('.menu') && !s.closest('.timeline__rio')).forEach((svg) => {
      const paths = $$('path', svg);
      drawOn(paths);
      const lines = paths.filter((p) => p.classList.contains('orn-stem') || p.classList.contains('orn-river'));
      const leaves = paths.filter((p) => !lines.includes(p));
      const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 88%', once: true } });
      if (lines.length) tl.to(lines, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.1 }, 0);
      if (leaves.length) tl.to(leaves, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.out', stagger: 0.03 }, 0.4);
    });
  }

  /* ------------------------------------------------------------------
     7. Acordeão: linhas separadoras se desenham da esquerda p/ direita
     ------------------------------------------------------------------ */
  function initRules() {
    const rules = $$('.area__rule');
    gsap.set(rules, { scaleX: 0 });
    ScrollTrigger.batch(rules, {
      start: 'top 92%', once: true,
      onEnter: (b) => gsap.to(b, { scaleX: 1, duration: 1.4, ease: 'expo.out', stagger: 0.12 }),
    });
  }

  /* ------------------------------------------------------------------
     8. Frase em destaque: palavras de 0.2 a 1 conforme o scroll
     ------------------------------------------------------------------ */
  function initWords() {
    const el = $('[data-words]');
    if (!el) return;
    const words = [];
    const frag = document.createDocumentFragment();
    Array.from(el.childNodes).forEach((n) => {
      const italic = n.nodeType === 1 && n.tagName === 'EM';
      n.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
        const w = document.createElement('span');
        w.className = 'word';
        if (italic) { const em = document.createElement('em'); em.textContent = part; w.appendChild(em); }
        else w.textContent = part;
        frag.appendChild(w);
        words.push(w);
      });
    });
    el.textContent = '';
    el.appendChild(frag);

    // o estado "apagado" só é aplicado perto da seção (a leitura inicial da página fica íntegra)
    let built = false;
    const build = () => {
      if (built) return;
      built = true;
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 42%', scrub: 0.6 },
      });
      words.forEach((w, i) => {
        tl.fromTo(w, { opacity: 0.2 }, { opacity: 1, duration: 1 }, i * 0.55);
        const em = $('em', w);
        if (em) tl.fromTo(em, { color: '#EEEBE3' }, { color: '#C9C77F', duration: 1.2 }, i * 0.55 + 0.4);
      });
    };
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { build(); io.disconnect(); }
    }, { rootMargin: '120% 0px 120% 0px' });
    io.observe(el);
  }

  /* ------------------------------------------------------------------
     9. Passos: linha oliva conecta os 4 passos; número acende ao ser alcançado
     ------------------------------------------------------------------ */
  function initSteps() {
    if (!steps) return;
    layoutSteps();
    const n = stepNums.length;
    const state = { p: 0 };
    const apply = () => {
      stepsLine.style.transform = stepsVertical ? `scaleY(${state.p})` : `scaleX(${state.p})`;
      stepNums.forEach((num, i) => num.classList.toggle('is-lit', state.p >= i / (n - 1) - 0.002));
    };
    apply();
    gsap.to(state, {
      p: 1, ease: 'none', onUpdate: apply,
      scrollTrigger: { trigger: steps, start: 'top 72%', end: 'bottom 62%', scrub: 0.8, onRefresh: () => { layoutSteps(); apply(); } },
    });
  }

  /* ------------------------------------------------------------------
     10. Trajetória: pin + linha do tempo horizontal (desktop)
         gravura → foto conforme o progresso; mobile: reveal vertical
     ------------------------------------------------------------------ */
  function initTrajetoria() {
    const pin = $('[data-pin]');
    const track = $('[data-pin-track]');
    const vp = $('[data-pin-viewport]');
    const grav = $('[data-pin-gravura]');
    const prog = $('[data-pin-progress]');
    const items = $$('.tl-item', track);
    if (!pin || !track || !vp) return;

    const mm = gsap.matchMedia();
    mm.add({
      desk: '(min-width: 1024px) and (min-height: 600px)',
      mob: '(max-width: 1023px), (max-height: 599px)',
    }, (ctx) => {
      if (ctx.conditions.desk) {
        const rio = $$('.timeline__rio path', track);
        drawOn(rio);
        gsap.set(items, { opacity: 0, y: 40 });
        const shown = new Set();
        const dist = () => Math.max(0, track.scrollWidth - vp.clientWidth);

        const check = () => {
          const vr = vp.getBoundingClientRect();
          items.forEach((it) => {
            const r = it.getBoundingClientRect();
            const inView = r.left < vr.right - vr.width * 0.1 && r.top < window.innerHeight * 0.88;
            if (inView && !shown.has(it)) {
              shown.add(it);
              gsap.to(it, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', overwrite: true });
            } else if (!inView && shown.has(it) && r.left > vr.right) {
              shown.delete(it);
              gsap.to(it, { opacity: 0, y: 40, duration: 0.5, ease: 'power2.in', overwrite: true });
            }
          });
        };

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => '+=' + (dist() + window.innerHeight * 0.5),
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => -dist(), duration: 1 }, 0)
          .fromTo(grav, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8 }, 0.08)
          // a ponta do rio acompanha a janela visível (85% da largura), terminando completo
          .fromTo(rio, { strokeDashoffset: () => 1 - Math.min(1, (vp.clientWidth * 0.85) / track.scrollWidth) }, { strokeDashoffset: 0, duration: 1 }, 0)
          .fromTo(prog, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);

        // checa a cada quadro só enquanto a seção está na tela (o scrub continua após a rolagem parar)
        let near = false;
        const tick = () => { if (near) check(); };
        ScrollTrigger.create({ trigger: pin.closest('section'), start: 'top bottom', end: 'bottom top', onToggle: (self) => { near = self.isActive; }, onRefresh: check });
        gsap.ticker.add(tick);
        return () => { gsap.ticker.remove(tick); gsap.set(items, { clearProps: 'opacity,transform' }); };
      }

      // mobile: timeline vertical com reveal simples
      gsap.set(items, { opacity: 0, y: 28 });
      ScrollTrigger.batch(items, {
        start: 'top 90%', once: true,
        onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08 }),
      });
      return () => gsap.set(items, { clearProps: 'opacity,transform' });
    });
  }

  /* ------------------------------------------------------------------
     12. Parallax leve (yPercent ±8) em imagens e ornamentos
     ------------------------------------------------------------------ */
  function initParallax() {
    $$('[data-parallax]').forEach((el) => {
      const amt = parseFloat(el.dataset.parallax) || 8;
      gsap.fromTo(el, { yPercent: -amt }, {
        yPercent: amt, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  }

  /* ------------------------------------------------------------------
     13. Rodapé: letras do wordmark sobem em stagger
     ------------------------------------------------------------------ */
  function initFooter() {
    const chars = [];
    fitLines.forEach((line) => {
      const text = line.textContent;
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
    ScrollTrigger.create({
      trigger: $('[data-footer-mark]'), start: 'top 88%', once: true,
      onEnter: () => gsap.to(chars, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.045 }),
    });
  }

  /* ---------- inicialização ---------- */
  initReveals();
  initOrnaments();
  initRules();
  initWords();
  initTrajetoria();
  initParallax();
  initFooter();

  fontsReady.then(() => {
    initTitles();
    initSteps();
    fitFooter();
    ScrollTrigger.refresh();
  });

  window.addEventListener('resize', debounce(() => { fitFooter(); layoutSteps(); }, 150));
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
