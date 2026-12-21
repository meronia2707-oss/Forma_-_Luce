import React, { lazy, Suspense } from 'react';
import Link from '../components/Link';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import RippleImage from '../effects/RippleImage';

const DustParticles = lazy(() => import('../effects/DustParticles'));

export default function Home() {
  const waUrl = "https://wa.me/393452201831?text=Buongiorno%2C%20vorrei%20informazioni%20per%20un%20lavoro%20di%20cartongesso%20e%20luce.";

  return (
    <div className="space-y-28 sm:space-y-36 pb-28">
      
      {/* ─── 1. HERO CON POLVERE SOTTILE, SLOGAN RICHIESTO E CORSIVO ELEGANTE ─── */}
      <section 
        className="relative pt-16 sm:pt-24 pb-16 border-b border-[#d9d7d2]/70 overflow-hidden" 
        style={{ position: 'relative' }}
      >
        {/* Polvere sottile in sospensione (Effetto 19) */}
        <Suspense fallback={null}>
          <DustParticles count={150} dotSize={2.5} />
        </Suspense>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            
            {/* Testi Hero */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 border border-[#141414]/15 bg-[#141414]/[0.02]">
                <span 
                  className="w-1.5 h-1.5 rounded-full inline-block"
                  style={{ backgroundColor: 'var(--accent-yellow)' }}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#141414]/70">
                  Monza &bull; Brianza &bull; Milano
                </span>
              </div>

              {/* SLOGAN ESATTO RICHIESTO: “Diamo forma alla tua casa.” */}
              <h1 data-split className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#141414] leading-[1.04]">
                Diamo <span className="font-serif italic font-normal text-5xl sm:text-7xl lg:text-8xl text-[#141414]">forma</span> alla tua casa.
              </h1>

              {/* SOTTO: “Cartongesso, impianti elettrici e ristrutturazioni rapide.” */}
              <div className="space-y-2.5">
                <p className="text-lg sm:text-xl font-medium text-[#141414] leading-snug">
                  Cartongesso, impianti elettrici e <span className="font-serif italic text-xl sm:text-2xl font-normal">ristrutturazioni rapide</span>.
                </p>
                <p className="text-sm sm:text-base text-[#141414]/75 leading-relaxed max-w-xl">
                  Controsoffitti sartoriali, velette e gole LED a scomparsa totale. 
                  Un solo artigiano specializzato per la struttura e l'impiantistica, con tempi certi e cantiere pulito.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link to="/contatti" label="Contatti" className="btn btn--solid uppercase tracking-wider text-xs px-6 py-3">
                  Richiedi preventivo
                </Link>
                <Link to="/lavori" label="Lavori" className="btn uppercase tracking-wider text-xs px-6 py-3 hover-underline-reveal">
                  Guarda i lavori
                </Link>
              </div>

              <div className="pt-2 text-xs text-[#141414]/60 flex items-center gap-3">
                <span className="font-serif italic text-sm text-[#141414]/80">&ldquo;Nessun intermediario, massima cura dei dettagli.&rdquo;</span>
              </div>
            </div>

            {/* Foto Hero con Ondulazione (Effetto 17) */}
            <div className="lg:col-span-5">
              <div className="border border-[#141414]/25 p-2.5 bg-[#f4f3f0] interactive-card">
                <RippleImage
                  src="/images/parete_led_pietra.jpg"
                  alt="Parete in pietra naturale con taglio luce LED verticale a Lesmo"
                  aspectRatio="4 / 3"
                  amp={0.005}
                  className="w-full"
                />
                <div className="mt-3 px-1.5 flex items-baseline justify-between text-xs text-[#141414]/80">
                  <span className="font-medium">Parete in pietra naturale e <span className="font-serif italic text-sm">gola LED</span></span>
                  <span className="text-[11px] font-mono text-[#141414]/50">Lesmo (MB)</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 2. TRE LAVORI IN EVIDENZA (PROPORZIONI ELEGANTE & HOVER REATTIVO) ─── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-12 pb-4 border-b border-[#d9d7d2]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#141414]/50 block mb-1">
              01 / Selezione cantieri
            </span>
            <h2 data-split className="text-3xl sm:text-4xl font-semibold text-[#141414]">
              Lavori <span className="font-serif italic font-normal text-3xl sm:text-5xl">recenti</span>
            </h2>
          </div>
          <Link to="/lavori" label="Lavori" className="text-xs uppercase tracking-wider font-semibold text-[#141414] hover-underline-reveal">
            Tutti i cantieri &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          
          {/* Lavoro 1 */}
          <article className="border border-[#d9d7d2] p-4 flex flex-col justify-between bg-[#f4f3f0] interactive-card group">
            <div>
              <div className="overflow-hidden aspect-[4/3] bg-[#d9d7d2] mb-5 image-zoom-container">
                <img
                  src="/images/parete_led_pietra.jpg"
                  alt="Parete in pietra con gola luminosa LED a Lesmo"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#141414]/60 block mb-1.5">
                Cartongesso &bull; Luce LED
              </span>
              <h3 className="text-base font-semibold text-[#141414] leading-snug group-hover:text-[#141414] transition-colors">
                Gola luminosa radente su pietra a spacco
              </h3>
              <p className="text-xs text-[#141414]/75 mt-2.5 leading-relaxed">
                Taglio di luce verticale integrato a raso per esaltare la consistenza materica della roccia all'ingresso.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-[#d9d7d2]/70 text-[11px] font-mono text-[#141414]/50 flex items-center justify-between">
              <span>Lesmo (MB)</span>
              <span className="text-[#141414]/40 font-serif italic text-xs">Finito</span>
            </div>
          </article>

          {/* Lavoro 2 */}
          <article className="border border-[#d9d7d2] p-4 flex flex-col justify-between bg-[#f4f3f0] interactive-card group">
            <div>
              <div className="overflow-hidden aspect-[4/3] bg-[#d9d7d2] mb-5 image-zoom-container">
                <img
                  src="/images/mansarda_cartongesso.jpg"
                  alt="Controsoffitto mansarda con tagli LED inclinati a Monza"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#141414]/60 block mb-1.5">
                Cartongesso &bull; Impianti
              </span>
              <h3 className="text-base font-semibold text-[#141414] leading-snug group-hover:text-[#141414] transition-colors">
                Riqualificazione sottotetto e tagli luce inclinati
              </h3>
              <p className="text-xs text-[#141414]/75 mt-2.5 leading-relaxed">
                Falde del tetto sagomate con profili LED a filo muro, bocchette filomuro e boiserie acustica coordinata.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-[#d9d7d2]/70 text-[11px] font-mono text-[#141414]/50 flex items-center justify-between">
              <span>Monza (MB)</span>
              <span className="text-[#141414]/40 font-serif italic text-xs">Finito</span>
            </div>
          </article>

          {/* Lavoro 3 */}
          <article className="border border-[#d9d7d2] p-4 flex flex-col justify-between bg-[#f4f3f0] interactive-card group">
            <div>
              <div className="overflow-hidden aspect-[4/3] bg-[#d9d7d2] mb-5 image-zoom-container">
                {/* TODO: Inserire foto reale controsoffitto open space */}
                <img
                  src="/images/placeholder_controsoffitto.svg"
                  alt="Controsoffitto open space e veletta perimetrale"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#141414]/60 block mb-1.5">
                Cartongesso d'arredo
              </span>
              <h3 className="text-base font-semibold text-[#141414] leading-snug group-hover:text-[#141414] transition-colors">
                Controsoffitto open space con veletta perimetrale
              </h3>
              <p className="text-xs text-[#141414]/75 mt-2.5 leading-relaxed">
                Ribassamento geometrico per alloggiare illuminazione indiretta soffusa e isolare termicamente il living.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-[#d9d7d2]/70 text-[11px] font-mono text-[#141414]/50 flex items-center justify-between">
              <span>Brianza (MB)</span>
              <span className="text-[#141414]/40 font-serif italic text-xs">In corso</span>
            </div>
          </article>

        </div>
      </section>

      {/* ─── 3. SLIDER PRIMA / DOPO (EFFETTO 7) ─── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#141414]/50 block mb-1">
            02 / Confronto fotografico
          </span>
          <h2 data-split className="text-3xl sm:text-4xl font-semibold text-[#141414]">
            Dalla struttura alla <span className="font-serif italic font-normal text-3xl sm:text-5xl">luce finita</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#141414]/70 mt-2.5 max-w-md mx-auto">
            Trascina il cursore orizzontale per osservare il passaggio dal grezzo dell'orditura alla rasatura complanare con luce accesa.
          </p>
        </div>

        <div className="border border-[#141414]/25 p-2.5 bg-[#f4f3f0] interactive-card">
          <BeforeAfterSlider
            beforeSrc="/images/prima_cantiere.svg"
            beforeAlt="Parete allo stato grezzo prima dell'intervento"
            afterSrc="/images/parete_led_pietra.jpg"
            afterAlt="Parete con pietra naturale e gola LED radente ultimata"
            beforeTag="Grezzo"
            afterTag="Finito"
            aspectRatio="4 / 3"
          />
        </div>
      </section>

      {/* ─── 4. I DUE MESTIERI ─── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="border-t border-b border-[#d9d7d2] py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            
            <div className="md:col-span-5 space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#141414]/50 block">
                03 / Competenze coordinate
              </span>
              <h2 data-split className="text-3xl sm:text-4xl font-semibold text-[#141414]">
                I due mestieri, <br />
                <span className="font-serif italic font-normal text-3xl sm:text-5xl">una sola mano</span>.
              </h2>
              <p className="text-xs text-[#141414]/65 pt-2 max-w-sm leading-relaxed">
                Nessun rimpallo di responsabilità: chi costruisce le velette è lo stesso professionista che stende le linee e allaccia i LED.
              </p>
            </div>

            <div className="md:col-span-7 space-y-6">
              <div className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] interactive-card">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/50 block mb-1">Disciplina A</span>
                <h3 className="text-lg font-semibold text-[#141414] mb-1.5">
                  Cartongesso d'arredo &amp; rasatura Q4
                </h3>
                <p className="text-xs sm:text-sm text-[#141414]/80 leading-relaxed">
                  Pareti divisorie ad alto potere fonoisolante, controsoffitti sagomati, velette e gole luminose complanari senza la minima giunzione visibile.
                </p>
              </div>

              <div className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] interactive-card">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/50 block mb-1">Disciplina B</span>
                <h3 className="text-lg font-semibold text-[#141414] mb-1.5">
                  Impianti elettrici civili &amp; illuminazione LED
                </h3>
                <p className="text-xs sm:text-sm text-[#141414]/80 leading-relaxed">
                  Impianti civili a norma, allacciamento strip LED professionali a 24V, dimmerazione domotica e quadri elettrici con dichiarazione di conformità.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 5. COME LAVORO (NUMERATI CON ACCENTO ELEGANTE) ─── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#141414]/50 block mb-1">
            04 / Metodo di lavoro
          </span>
          <h2 data-split className="text-3xl sm:text-4xl font-semibold text-[#141414]">
            Il nostro <span className="font-serif italic font-normal text-3xl sm:text-5xl">metodo</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Sopralluogo',
              desc: 'Rilievo millimetrico delle quote, analisi delle pareti e verifica delle predisposizioni elettriche esistenti.'
            },
            {
              step: '02',
              title: 'Preventivo',
              desc: 'Computo dettagliato con voci chiare per materiali e manodopera, tempi certi di esecuzione e prezzo bloccato.'
            },
            {
              step: '03',
              title: 'Esecuzione',
              desc: 'Posa orditura metallica, lastre in cartongesso, rasatura Q4, tiraggio linee elettriche e pulizia costante dell\'ambiente.'
            },
            {
              step: '04',
              title: 'Collaudo',
              desc: 'Accensione e verifica di tutte le linee LED, bilanciamento dei carichi elettrici e consegna dell\'opera finita.'
            }
          ].map((item) => (
            <div 
              key={item.step} 
              className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] interactive-card flex flex-col justify-between"
            >
              <div>
                <span className="font-serif italic text-2xl text-[#141414]/40 block mb-4">
                  {item.step}.
                </span>
                <h3 className="text-base font-semibold text-[#141414] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#141414]/75 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 6. CTA FINALE ─── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="border border-[#141414] p-10 sm:p-16 bg-[#f4f3f0] interactive-card">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#141414]/50 block mb-2">
            Inizia da qui
          </span>
          <h2 data-split className="text-3xl sm:text-5xl font-semibold text-[#141414]">
            Diamo vita al tuo <span className="font-serif italic font-normal text-4xl sm:text-6xl">progetto</span>.
          </h2>
          <p className="text-xs sm:text-sm text-[#141414]/75 mt-3 max-w-lg mx-auto leading-relaxed">
            Invia una foto della stanza o una piantina. Rispondo direttamente per fissare un sopralluogo tecnico senza impegno.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contatti" label="Contatti" className="btn btn--solid w-full sm:w-auto uppercase tracking-wider text-xs px-8 py-3.5">
              Richiedi preventivo
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="btn w-full sm:w-auto uppercase tracking-wider text-xs px-8 py-3.5 hover-underline-reveal"
            >
              Scrivi su WhatsApp
            </a>
          </div>

          <p className="text-[11px] font-mono text-[#141414]/50 mt-6">
            Operativo a Monza, Lesmo, Vimercate, Arcore, Lissone, Desio e Milano.
          </p>
        </div>
      </section>

    </div>
  );
}
