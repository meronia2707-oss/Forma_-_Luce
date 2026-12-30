import React, { useEffect, useRef, useState } from 'react';
import { scrollTo } from '../hooks/useLenis';

const fra = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));

/**
 * Esperienza immersiva luce scroll-driven:
 * - Pin centrato nel viewport visibile sotto l'header sticky (top-20 h-[calc(100vh-5rem)])
 * - Altezza e proporzioni calibrate (aspect-[16/10] max-h-[48vh]) per garantire che la cornice sia SEMPRE chiusa e visibile su ogni risoluzione
 * - Nessun data-split sul titolo per prevenire mascherature GSAP che troncano le lettere
 * - Transizione fisica a più livelli: Spento -> Gola LED 3000K + Optical Bloom -> Piena luce 450 Lux
 * - Vignettatura scura radiale dinamica che si ritira verso l'esterno
 * - Bagliore ambrato caldo d'ambiente sul retro della cornice (Backlight 3000K)
 * - Preset rapidi cliccabili con scorrimento fluido
 */
export default function AccendiStanza() {
  const sezione = useRef(null);
  const cardRef = useRef(null);
  const led = useRef(null);
  const bloom = useRef(null);
  const accesa = useRef(null);
  const vignetta = useRef(null);
  const barraProgresso = useRef(null);

  const [fase, setFase] = useState({
    num: '01',
    label: 'Penombra naturale',
    lux: '0 Lux',
    coloreDot: '#888888',
  });

  useEffect(() => {
    const fermo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;

    const calcola = () => {
      if (!sezione.current || !led.current || !bloom.current || !accesa.current || !vignetta.current) return;

      const r = sezione.current.getBoundingClientRect();
      const maxScroll = r.height - window.innerHeight;
      if (maxScroll <= 0) return;

      // Progresso normalizzato 0..1 della sezione bloccata
      const p = fermo ? 1 : fra(-r.top, 0, maxScroll);

      // ─── FASE 1: LED 3000K (sale tra p=0.10 e p=0.48) ───
      const opacitaLed = fra(p, 0.10, 0.48);
      led.current.style.opacity = opacitaLed;

      // ─── EFFETTO BLOOM: bagliore caldo con diffusione ottica sulle gole ───
      const intensitaBloom = p < 0.52 
        ? fra(p, 0.12, 0.48) * 0.95 
        : Math.max(0.15, 0.95 - fra(p, 0.52, 0.85) * 0.8);
      bloom.current.style.opacity = intensitaBloom;

      // ─── FASE 2: LUCE AMBIENTE TOTALE (entra tra p=0.50 e p=0.85) ───
      const opacitaAccesa = fra(p, 0.50, 0.85);
      accesa.current.style.opacity = opacitaAccesa;

      // ─── VIGNETTATURA SCURA RADIALE: si ritira e sfuma verso l'esterno ───
      const opacitaVignetta = Math.max(0, 0.82 - fra(p, 0.12, 0.82) * 0.82);
      const stopTrasparente = 30 + fra(p, 0.12, 0.85) * 55; // Da 30% a 85%
      vignetta.current.style.background = `radial-gradient(ellipse at 50% 38%, transparent ${stopTrasparente}%, rgba(12, 10, 8, ${opacitaVignetta}) 100%)`;

      // ─── BAGLIORE AMBIENTE SULLA CORNICE (Backlight 3000K) ───
      if (cardRef.current) {
        const bagliore = fra(p, 0.12, 0.48) * (1 - fra(p, 0.65, 0.95) * 0.45);
        cardRef.current.style.boxShadow = bagliore > 0.05
          ? `0 20px 60px -15px rgba(220, 150, 40, ${(bagliore * 0.35).toFixed(3)}), 0 2px 10px rgba(0,0,0,0.06)`
          : '0 2px 10px rgba(0,0,0,0.04)';
      }

      // ─── BARRA DEL DIMMER INFERIORE ───
      if (barraProgresso.current) {
        barraProgresso.current.style.width = `${(p * 100).toFixed(1)}%`;
      }

      // ─── DICITURA TELEMETRIA (A GRADINI PER PRESERVARE IL RENDERING A 120FPS) ───
      if (p < 0.22) {
        setFase((prev) => (prev.num === '01' ? prev : {
          num: '01',
          label: 'Penombra naturale',
          lux: '0 Lux',
          coloreDot: '#737373',
        }));
      } else if (p < 0.62) {
        setFase((prev) => (prev.num === '02' ? prev : {
          num: '02',
          label: 'Gole LED 3000K + Velette a scomparsa',
          lux: '3000K Caldo',
          coloreDot: '#e89a24',
        }));
      } else {
        setFase((prev) => (prev.num === '03' ? prev : {
          num: '03',
          label: 'Illuminazione diffusa totale',
          lux: '450 Lux',
          coloreDot: '#f59e0b',
        }));
      }
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(calcola);
    };

    calcola();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Salto morbido agli stati chiave al click sui preset
  const saltaA = (percentuale) => {
    if (!sezione.current) return;
    const box = sezione.current.getBoundingClientRect();
    const scrollAssoluto = window.scrollY + box.top;
    const maxScroll = sezione.current.offsetHeight - window.innerHeight;
    const targetY = scrollAssoluto + (maxScroll * percentuale);
    scrollTo(targetY);
  };

  const imgClass = 'pointer-events-none absolute inset-0 h-full w-full object-cover select-none will-change-[opacity]';

  return (
    <section 
      ref={sezione} 
      className="relative h-[140vh] sm:h-[200vh]"
      aria-label="Esperienza immersiva di accensione della luce"
    >
      {/* Container Sticky ancorato nello spazio visibile sopra la MobileBar (con pb-16 su mobile) */}
      <div className="sticky top-20 sm:top-22 h-[calc(100dvh-5rem)] sm:h-[calc(100vh-5.5rem)] pb-16 md:pb-0 w-full flex flex-col items-center justify-center px-3 sm:px-6">
        
        {/* Intestazione Sezione: compatta, elegante, senza data-split per evitare tagli orizzontali */}
        <div className="text-center mb-3 sm:mb-4 max-w-xl px-2">
          <p className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#141414]/60 mb-1">
            Controllo luce &bull; Mansarda Monza
          </p>
          <h2 className="font-serif italic text-2xl sm:text-3xl md:text-4xl font-normal text-[#141414] leading-snug">
            Scorri per accendere la stanza.
          </h2>
          <p className="text-xs text-[#141414]/70 mt-1 hidden sm:block font-sans">
            Dalla penombra alla luce totale: osserva come la veletta sagomata e il taglio LED trasformano i volumi.
          </p>
        </div>

        {/* Quadro Interattivo Fotografico: proporzioni calibrate per non sbordare mai dal fondo dello schermo */}
        <div 
          ref={cardRef}
          className="relative w-full max-w-2xl sm:max-w-3xl border border-[#141414]/20 p-2 sm:p-2.5 bg-[#fdfdfb] interactive-card transition-shadow duration-300"
        >
          
          <div className="relative aspect-[16/10] max-h-[30vh] sm:max-h-[45vh] w-full overflow-hidden bg-[#100e0c] rounded-[1px]">
            {/* Livello 1: Stanza buia / penombra */}
            <img
              className={imgClass}
              src="/stanza/spente.webp"
              alt="Mansarda prima dell'accensione delle gole luminose"
              loading="eager"
            />

            {/* Livello 2: Gole LED calde a 3000K */}
            <img
              ref={led}
              className={imgClass}
              style={{ opacity: 0 }}
              src="/stanza/led.webp"
              alt="Mansarda con tagli di luce LED a 3000K accesi nelle velette"
            />

            {/* Livello 2B: Maschera Optical Bloom (diffusione e alone caldo) */}
            <img
              ref={bloom}
              className={imgClass}
              style={{ 
                opacity: 0, 
                mixBlendMode: 'screen', 
                filter: 'blur(16px) brightness(1.6) saturate(1.4)' 
              }}
              src="/stanza/led.webp"
              alt=""
              aria-hidden="true"
            />

            {/* Livello 3: Accensione ambiente completa */}
            <img
              ref={accesa}
              className={imgClass}
              style={{ opacity: 0 }}
              src="/stanza/accese.webp"
              alt="Mansarda con illuminazione totale e rasatura completata"
            />

            {/* Livello 4: Vignettatura radiale dinamica che si ritira */}
            <div 
              ref={vignetta}
              className="pointer-events-none absolute inset-0 transition-none will-change-[background]"
              aria-hidden="true"
            />

            {/* Overlay Lux in alto a destra */}
            <div className="pointer-events-none absolute top-2.5 right-2.5 bg-[#141414]/75 backdrop-blur-sm text-[10px] font-mono uppercase tracking-wider text-white/90 px-2 py-0.5 rounded-[2px] border border-white/10">
              {fase.lux}
            </div>
          </div>

          {/* SOTTO: Barra Dimmer e Telemetria Coordinata */}
          <div className="mt-2.5 px-1 space-y-2">
            
            {/* Riga di stato e preset cliccabili */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 sm:gap-2 text-xs text-[#141414]">
              
              {/* Dicitura fase corrente */}
              <div className="flex items-center gap-2 min-w-0 w-full sm:w-auto">
                <span
                  className="w-2 h-2 rounded-full inline-block transition-colors duration-300 shadow-sm shrink-0"
                  style={{ backgroundColor: fase.coloreDot }}
                  aria-hidden="true"
                />
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold text-[#141414] truncate">
                  {fase.num} &bull; {fase.label}
                </span>
              </div>

              {/* Pulsanti di preset rapido (Spento / LED / Tutto acceso) */}
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono shrink-0 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={() => saltaA(0.05)}
                  className="px-2 py-1 sm:py-0.5 border border-[#d9d7d2] bg-white/80 hover:bg-[#141414] hover:text-white transition-colors cursor-pointer rounded-[2px]"
                >
                  Spento
                </button>
                <button
                  type="button"
                  onClick={() => saltaA(0.40)}
                  className="px-2 py-1 sm:py-0.5 border border-[#d9d7d2] bg-white/80 hover:bg-[#141414] hover:text-white transition-colors cursor-pointer rounded-[2px]"
                >
                  Gola LED
                </button>
                <button
                  type="button"
                  onClick={() => saltaA(0.85)}
                  className="px-2 py-1 sm:py-0.5 border border-[#d9d7d2] bg-white/80 hover:bg-[#141414] hover:text-white transition-colors cursor-pointer rounded-[2px]"
                >
                  Piena luce
                </button>
              </div>
            </div>

            {/* Sottile barra dimmer orizzontale */}
            <div className="relative w-full h-[2px] bg-[#d9d7d2]/70 rounded-full overflow-hidden">
              <div 
                ref={barraProgresso}
                className="absolute top-0 left-0 bottom-0 bg-[#141414] transition-none rounded-full"
                style={{ width: '0%' }}
              />
            </div>

            {/* Scheda descrittiva del cantiere in evidenza */}
            <div className="pt-2 border-t border-[#d9d7d2]/60 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
              <div className="space-y-0.5">
                <p className="font-serif italic text-sm sm:text-base font-normal text-[#141414]">
                  Riqualificazione sottotetto e tagli LED inclinati &bull; Monza (MB)
                </p>
                <p className="text-[11px] sm:text-xs text-[#141414]/75 font-sans leading-relaxed max-w-xl">
                  Controsoffitto sagomato sulle falde del tetto con profili LED a filo, bocchette filomuro e boiserie acustica.
                </p>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#141414]/50 shrink-0">
                Cartongesso &bull; Impianti &bull; 2026
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
