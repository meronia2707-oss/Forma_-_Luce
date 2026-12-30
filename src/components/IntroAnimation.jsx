import React, { useEffect, useRef, useState, useCallback } from 'react';

export default function IntroAnimation({ onComplete }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [isVia, setIsVia] = useState(false);
  const [isMounted, setIsMounted] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      return !sessionStorage.getItem('forma_luce_intro_seen');
    } catch {
      return true;
    }
  });
  const animRef = useRef({ id: null, t0: null, ended: false });

  const fine = useCallback(() => {
    if (animRef.current.ended) return;
    animRef.current.ended = true;
    try {
      sessionStorage.setItem('forma_luce_intro_seen', '1');
    } catch {
      // Ignora errori di storage
    }
    if (animRef.current.id) {
      cancelAnimationFrame(animRef.current.id);
    }
    setIsVia(true);
    if (onComplete) onComplete();
    setTimeout(() => {
      setIsMounted(false);
    }, 350);
  }, [onComplete]);

  const startAnimation = useCallback(() => {
    const container = containerRef.current;
    const c = canvasRef.current;
    if (!container || !c) return;

    const x = c.getContext('2d');
    if (!x) return;

    animRef.current.ended = false;
    animRef.current.t0 = null;
    setIsVia(false);

    const FRASE = ['Diamo forma', 'alla luce.'];
    let W = 0;
    let H = 0;

    const lim = (v) => Math.max(0, Math.min(1, v));
    const morbido = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
    const mix = (a, b, k) => a + (b - a) * k;

    function misura() {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = container.clientWidth;
      H = container.clientHeight;
      c.width = W * d;
      c.height = H * d;
      x.setTransform(d, 0, 0, d, 0, 0);
    }

    function arco(cx, y, w, h) {
      x.beginPath();
      x.moveTo(cx - w / 2, y + h);
      x.lineTo(cx - w / 2, y + w / 2);
      x.arc(cx, y + w / 2, w / 2, Math.PI, 0);
      x.lineTo(cx + w / 2, y + h);
      x.closePath();
    }

    function disegna(t) {
      const apri = morbido(lim(t / 650)); // gli archi si aprono
      const piega = morbido(lim((t - 500) / 750)); // diventano un solo arco
      const linee = 1 - lim((t - 500) / 400); // i raggi spariscono subito
      const testo = lim((t - 1150) / 400);
      const luce = morbido(lim((t - 1100) / 700));
      const esci = lim((t - 2700) / 650);

      const cw = Math.min(W * 0.82, 440);
      const ch = Math.min(cw * 1.25, H * 0.82);
      const cx = W / 2;
      const cy = H / 2;
      const aw = cw * 0.52;
      const ah = ch * 0.56;
      const ay = cy - ch / 2 + ch * 0.15; // arco finale

      // Sfondo carta che combacia perfettamente con lo sfondo del sito (#f4f3f0)
      x.fillStyle = '#f4f3f0';
      x.fillRect(0, 0, W, H);

      const bw = mix(W, cw, piega);
      const bh = mix(H, ch, piega);

      // Riquadro architettonico nero profondo
      x.fillStyle = '#0d100e';
      x.fillRect(cx - bw / 2, cy - bh / 2, bw, bh);

      x.save();
      x.beginPath();
      x.rect(cx - bw / 2, cy - bh / 2, bw, bh);
      x.clip();

      x.lineWidth = 1;
      x.strokeStyle = `rgba(253,253,251,${0.16 * linee})`;
      for (let i = 0; i < 24; i++) {
        // raggi tutto attorno
        const g = (i / 24) * Math.PI * 2;
        const R = Math.hypot(W, H) * apri;
        x.beginPath();
        x.moveTo(cx, cy);
        x.lineTo(cx + Math.cos(g) * R, cy + Math.sin(g) * R);
        x.stroke();
      }

      for (let i = 0; i < 7; i++) {
        // archi a gradoni
        const k = Math.pow(0.7, i) * apri * 1.5;
        const w = Math.min(W, H) * k;
        const h = w * 1.35;
        x.strokeStyle = `rgba(253,253,251,${i === 3 ? 0.35 : 0.35 * (1 - piega)})`;
        arco(cx, mix(cy - h / 2, ay, piega), mix(w, aw, piega), mix(h, ah, piega));
        x.stroke();
      }

      if (luce > 0) {
        // LED 3000K caldo che sale dai due lati
        x.save();
        x.beginPath();
        x.rect(0, ay + ah - (ah + 40) * luce, W, (ah + 40) * luce + 40);
        x.clip(); // margine per il bagliore
        x.shadowColor = '#ffc978';
        x.shadowBlur = 28;
        x.strokeStyle = '#ffe3b8';
        x.lineWidth = 2;
        arco(cx, ay, aw, ah);
        x.stroke();
        x.restore();
      }

      // Testo editoriale in Cormorant Garamond corsivo elegante
      x.globalAlpha = testo;
      x.textAlign = 'center';
      x.fillStyle = '#fdfdfb';
      const f = Math.min(cw * 0.075, ch * 0.06);
      x.font = `italic 300 ${f * 1.35}px "Cormorant Garamond", Georgia, serif`;
      FRASE.forEach((r, i) => x.fillText(r, cx, cy - ch / 2 + ch * 0.81 + i * f * 1.65));
      x.restore();

      if (esci > 0) {
        // Si entra nel sito attraverso l'arco luminoso
        const k = 1 + (Math.pow(esci, 3) * Math.hypot(W, H) * 3) / aw;
        const w = aw * k;
        const h = ah * k;
        x.save();
        x.globalCompositeOperation = 'destination-out';
        arco(cx, mix(ay, cy - h / 2, esci), w, h);
        x.fill();
        x.restore();
      }
    }

    const CARICA = 900; // durata del caricamento iniziale in ms

    function caricamento(p) {
      const l = Math.min(160, W * 0.4);
      const a = (W - l) / 2;
      x.fillStyle = '#0d100e';
      x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgba(253,253,251,.14)';
      x.fillRect(a, H / 2, l, 1);
      x.fillStyle = '#ffe3b8';
      x.fillRect(a, H / 2, l * morbido(p), 1);
      x.save();
      x.textAlign = 'center';
      x.fillStyle = '#b9bbb5';
      x.font = '12px "Plus Jakarta Sans", system-ui, sans-serif';
      x.fillText(Math.round(morbido(lim(p)) * 100) + '%', W / 2, H / 2 + 28);
      x.restore();
    }

    function passo(ora) {
      if (animRef.current.ended) return;
      if (animRef.current.t0 === null) animRef.current.t0 = ora;
      const delta = ora - animRef.current.t0;

      if (delta < CARICA) {
        caricamento(delta / CARICA);
        animRef.current.id = requestAnimationFrame(passo);
        return;
      }

      const t = (delta - CARICA) / 1.2; // 1.2 = rallentamento per maggiore solennità
      disegna(t);

      if (t < 3360) {
        animRef.current.id = requestAnimationFrame(passo);
      } else {
        fine();
      }
    }

    function parti() {
      if (animRef.current.ended) return;
      if (animRef.current.id) cancelAnimationFrame(animRef.current.id);
      misura();
      animRef.current.t0 = null;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        disegna(2500);
        setTimeout(fine, 1000);
        return;
      }

      animRef.current.id = requestAnimationFrame(passo);
    }

    const handleResize = () => {
      misura();
    };

    window.addEventListener('resize', handleResize);
    misura();
    caricamento(0);

    if (document.fonts && document.fonts.load) {
      document.fonts
        .load('italic 300 40px "Cormorant Garamond"')
        .catch(() => {})
        .finally(parti);
    } else {
      parti();
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animRef.current.id) {
        cancelAnimationFrame(animRef.current.id);
      }
    };
  }, [fine]);

  useEffect(() => {
    if (isMounted) {
      const cleanup = startAnimation();
      return cleanup;
    }
  }, [isMounted, startAnimation]);

  // Listener per replay su richiesta (es. pulsante nel footer)
  useEffect(() => {
    const handleReplay = () => {
      setIsMounted(true);
      setIsVia(false);
    };

    window.addEventListener('app:replay-intro', handleReplay);
    return () => window.removeEventListener('app:replay-intro', handleReplay);
  }, []);

  if (!isMounted) return null;

  return (
    <div
      ref={containerRef}
      id="intro"
      className={`fixed inset-0 z-[99999] transition-opacity duration-300 ${
        isVia ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
      aria-label="Animazione di introduzione Forma &amp; Luce"
      role="region"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <button
        type="button"
        id="salta"
        onClick={fine}
        className="absolute right-5 sm:right-8 bottom-[calc(76px+env(safe-area-inset-bottom,0px))] md:bottom-8 bg-[#f4f3f0] text-[#141414] border border-[#8d8f8a] px-4 py-2.5 text-xs font-sans tracking-[0.14em] uppercase font-medium hover:bg-[#141414] hover:text-[#f4f3f0] hover:border-[#141414] transition-colors cursor-pointer z-20 rounded-[2px] shadow-md active:scale-95"
      >
        Salta
      </button>
    </div>
  );
}
