import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ */
/* 1. Titolo a righe con mascherina                                    */
/* Uso: <h2 data-split>Pareti dritte, impianti sicuri</h2>             */
/* ------------------------------------------------------------------ */
export function initTitles(selector = '[data-split]') {
  if (reduceMotion()) return;
  const run = () => {
    document.querySelectorAll(selector).forEach((el) => {
      if (el.dataset.splitReady) return;
      el.dataset.splitReady = '1';
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines', // ogni riga ha la sua mascherina: il testo sale da dietro
        autoSplit: true, // si ricalcola da solo al resize e dopo il caricamento dei font
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.12,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        },
      });
    });
  };
  // aspetta i font, altrimenti le righe si spezzano nel punto sbagliato
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
  else run();
}

/* ------------------------------------------------------------------ */
/* 7. Slider prima/dopo trascinabile                                   */
/* Uso: vedi README (blocco .ba)                                       */
/* ------------------------------------------------------------------ */
export function initBeforeAfter({ animate = true } = {}) {
  document.querySelectorAll('[data-ba]').forEach((root) => {
    if (root.dataset.baReady) return;
    root.dataset.baReady = '1';
    const before = root.querySelector('.ba__before');
    const handle = root.querySelector('.ba__handle');
    if (!before || !handle) return;

    const state = { p: 50 };
    const apply = () => {
      const p = Math.min(100, Math.max(0, state.p));
      before.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
      handle.style.left = `${p}%`;
      handle.setAttribute('aria-valuenow', String(Math.round(p)));
    };
    apply();

    const moveTo = gsap.quickTo(state, 'p', { duration: 0.4, ease: 'power3.out', onUpdate: apply });
    const fromEvent = (e) => {
      const r = root.getBoundingClientRect();
      moveTo(((e.clientX - r.left) / r.width) * 100);
    };

    let dragging = false;
    root.addEventListener('pointerdown', (e) => {
      dragging = true;
      root.setPointerCapture(e.pointerId);
      root.classList.add('is-drag');
      fromEvent(e);
    });
    root.addEventListener('pointermove', (e) => { if (dragging) fromEvent(e); });
    const stop = () => { dragging = false; root.classList.remove('is-drag'); };
    root.addEventListener('pointerup', stop);
    root.addEventListener('pointercancel', stop);

    handle.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 15 : 5;
      if (e.key === 'ArrowLeft') { e.preventDefault(); moveTo(state.p - step); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); moveTo(state.p + step); }
      else if (e.key === 'Home') { e.preventDefault(); moveTo(0); }
      else if (e.key === 'End') { e.preventDefault(); moveTo(100); }
    });

    // piccolo "invito" a trascinare, una sola volta, quando lo slider entra nello schermo
    if (animate && !reduceMotion()) {
      const hint = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 75%', once: true } })
        .to(state, { p: 32, duration: 0.7, ease: 'power2.inOut', onUpdate: apply })
        .to(state, { p: 68, duration: 1, ease: 'power2.inOut', onUpdate: apply })
        .to(state, { p: 50, duration: 0.7, ease: 'power2.inOut', onUpdate: apply });
      root.addEventListener('pointerdown', () => hint.kill(), { once: true });
    }
  });
}

/* ------------------------------------------------------------------ */
/* 10. Tasto con testo che scorre (solo CSS, qui si prepara il testo)  */
/* Uso: <a class="btn" href="#contatti">Richiedi preventivo</a>        */
/* ------------------------------------------------------------------ */
export function initButtons(selector = '.btn') {
  document.querySelectorAll(selector).forEach((b) => {
    if (b.querySelector('.btn__mask')) return;
    const label = b.textContent.trim();
    const mask = document.createElement('span');
    const t = document.createElement('span');
    mask.className = 'btn__mask';
    t.className = 'btn__t';
    t.dataset.text = label;
    t.textContent = label;
    mask.appendChild(t);
    b.textContent = '';
    b.appendChild(mask);
  });
}

/* ------------------------------------------------------------------ */
/* 13. Transizione di pagina con pannello                              */
/* Sito a pagine classiche: basta chiamare initPageTransition().       */
/* Sito React/Next: vedi README (coverPanel / revealPanel).            */
/* ------------------------------------------------------------------ */
const PT_KEY = 'pt-next';

export function coverPanel(label = '', duration = 0.8) {
  const panel = document.querySelector('.pt');
  if (!panel) return Promise.resolve();
  const text = panel.querySelector('.pt__label');
  if (text) text.textContent = label;
  return new Promise((resolve) => {
    gsap.fromTo(
      panel,
      { y: 0, yPercent: 100 },
      { yPercent: 0, duration, ease: 'power3.inOut', onComplete: resolve }
    );
  });
}

export function revealPanel(duration = 0.85, delay = 0.08) {
  const panel = document.querySelector('.pt');
  if (!panel) return Promise.resolve();
  document.documentElement.classList.remove('pt-enter');
  return new Promise((resolve) => {
    gsap.fromTo(
      panel,
      { y: 0, yPercent: 0 },
      { yPercent: -100, duration, delay, ease: 'power3.inOut', onComplete: resolve }
    );
  });
}

export function initPageTransition({ duration = 0.6 } = {}) {
  const panel = document.querySelector('.pt');
  if (!panel || reduceMotion()) return Promise.resolve();

  let arrived = Promise.resolve();
  let fromTransition = false;
  try { fromTransition = !!sessionStorage.getItem(PT_KEY); sessionStorage.removeItem(PT_KEY); } catch (e) { /* storage bloccato */ }

  if (fromTransition) {
    gsap.set(panel, { y: 0, yPercent: 0 });
    arrived = revealPanel(duration + 0.1, 0.15);
  } else {
    gsap.set(panel, { y: 0, yPercent: 100 });
  }

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || 'noTransition' in a.dataset) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return; // link esterni, mailto:, tel:
    if (url.pathname === location.pathname && url.search === location.search) return; // stessa pagina o solo #ancora
    e.preventDefault();
    try { sessionStorage.setItem(PT_KEY, '1'); } catch (err) { /* storage bloccato */ }
    coverPanel(a.dataset.label || a.textContent.trim(), duration).then(() => { location.href = url.href; });
  });

  // tasto "indietro" con pagina ripresa dalla cache del browser: riporta il pannello in basso
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) gsap.set(panel, { y: 0, yPercent: 100 });
  });

  return arrived;
}

/* ------------------------------------------------------------------ */
/* 14. Preloader con contatore 0-100                                   */
/* Parte solo alla prima visita della sessione. Restituisce una        */
/* Promise: quando si risolve, parte il resto delle animazioni.        */
/* ------------------------------------------------------------------ */
export function initPreloader({ minTime = 1.2, maxTime = 2.6, key = 'pre-seen' } = {}) {
  const el = document.querySelector('.pre');
  if (!el) return Promise.resolve();

  let skip = reduceMotion();
  try {
    if (sessionStorage.getItem(key) || sessionStorage.getItem(PT_KEY)) skip = true;
    sessionStorage.setItem(key, '1');
  } catch (e) { /* storage bloccato: il preloader parte a ogni visita */ }

  if (skip) { el.remove(); return Promise.resolve(); }

  const n = el.querySelector('.pre__n');
  const bar = el.querySelector('.pre__bar');
  const state = { v: 0 };
  const render = () => {
    n.textContent = String(Math.round(state.v));
    bar.style.transform = `scaleX(${state.v / 100})`;
  };

  document.documentElement.classList.add('is-loading');

  const loaded = new Promise((res) => {
    if (document.readyState === 'complete') res();
    else window.addEventListener('load', res, { once: true });
  });
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  const ready = Promise.race([
    Promise.all([loaded, fonts]),
    new Promise((res) => setTimeout(res, maxTime * 1000)), // non resta mai bloccato oltre maxTime
  ]);

  return new Promise((resolve) => {
    const minDone = new Promise((res) => {
      gsap.to(state, { v: 90, duration: minTime, ease: 'power2.out', onUpdate: render, onComplete: res });
    });
    Promise.all([minDone, ready]).then(() => {
      gsap.timeline({
        onComplete: () => {
          el.remove();
          document.documentElement.classList.remove('is-loading');
          resolve();
        },
      })
        .to(state, { v: 100, duration: 0.35, ease: 'power1.out', onUpdate: render })
        .to(el, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '+=0.15');
    });
  });
}

/* ------------------------------------------------------------------ */
/* Avvio di tutto, nell'ordine giusto                                  */
/* ------------------------------------------------------------------ */
export function initAll() {
  initButtons();
  const arrived = initPageTransition();
  return Promise.all([initPreloader(), arrived]).then(() => {
    initTitles();
    initBeforeAfter();
    ScrollTrigger.refresh();
  });
}
