import React, { useEffect, useRef, useState } from 'react';

const fra = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));

/**
 * Esperienza interattiva a scroll: la stanza si illumina progressivamente
 * (spente -> velette e gole LED 3000K -> illuminazione totale).
 */
export default function AccendiStanza() {
  const sezione = useRef(null);
  const led = useRef(null);
  const accesa = useRef(null);
  const [faseLuce, setFaseLuce] = useState('01 / Luci spente');

  useEffect(() => {
    const fermo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const aggiorna = () => {
      if (!sezione.current || !led.current || !accesa.current) return;

      const r = sezione.current.getBoundingClientRect();
      const altezzaScroll = r.height - window.innerHeight;
      const p = fermo ? 1 : fra(-r.top, 0, altezzaScroll);

      // Interpolazione opacità
      const opacitaLed = fra(p, 0.08, 0.45);
      const opacitaAccesa = fra(p, 0.45, 0.82);

      led.current.style.opacity = opacitaLed;
      accesa.current.style.opacity = opacitaAccesa;

      // Dicitura stato interattivo
      if (p < 0.28) {
        setFaseLuce('01 / Luci spente');
      } else if (p < 0.65) {
        setFaseLuce('02 / Gole LED calde 3000K');
      } else {
        setFaseLuce('03 / Illuminazione completa');
      }
    };

    aggiorna();
    window.addEventListener('scroll', aggiorna, { passive: true });
    window.addEventListener('resize', aggiorna);

    return () => {
      window.removeEventListener('scroll', aggiorna);
      window.removeEventListener('resize', aggiorna);
    };
  }, []);

  const imgClass = 'absolute inset-0 h-full w-full object-cover transition-opacity duration-75 will-change-[opacity]';

  return (
    <section ref={sezione} className="relative h-[260vh]">
      <div className="sticky top-20 flex h-[calc(100vh-5rem)] flex-col items-center justify-center px-4 sm:px-6">
        
        {/* Intestazione Sezione */}
        <div className="text-center mb-6 max-w-2xl">
          <p className="text-xs text-[#141414]/60 font-normal tracking-wide mb-1">
            Esperienza di luce immersiva
          </p>
          <h2 data-split className="font-serif text-2xl sm:text-4xl lg:text-5xl font-medium text-[#141414]">
            Scorri per accendere la stanza.
          </h2>
          <p className="text-xs sm:text-sm text-[#141414]/70 mt-2">
            Continua a scorrere per osservare come la gola luminosa e le velette trasformano lo spazio.
          </p>
        </div>

        {/* Quadro Interattivo Fotografico */}
        <div className="relative w-full max-w-4xl border border-[#141414]/25 p-2 sm:p-2.5 bg-[#f4f3f0] interactive-card">
          
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
            {/* Livello 1: Stanza buia / spenta */}
            <img
              className={imgClass}
              src="/stanza/spente.webp"
              alt="Mansarda con luci spente"
            />

            {/* Livello 2: Solo Gole LED calde */}
            <img
              ref={led}
              className={imgClass}
              style={{ opacity: 0 }}
              src="/stanza/led.webp"
              alt="Mansarda con le gole LED accese a 3000K"
            />

            {/* Livello 3: Accensione totale */}
            <img
              ref={accesa}
              className={imgClass}
              style={{ opacity: 0 }}
              src="/stanza/accese.webp"
              alt="Mansarda con illuminazione totale completata"
            />
          </div>

          {/* Diciture inferiori coordinate */}
          <div className="mt-3 px-2 flex items-center justify-between text-xs text-[#141414]/80">
            <div className="flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full inline-block animate-pulse"
                style={{ backgroundColor: 'var(--accent-yellow)' }}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#141414]">
                {faseLuce}
              </span>
            </div>
            <span className="text-[11px] font-mono text-[#141414]/50 hidden sm:inline">
              Riqualificazione mansarda &bull; Monza (MB)
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
