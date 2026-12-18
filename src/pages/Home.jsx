import React, { lazy, Suspense } from 'react';
import Link from '../components/Link';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import RippleImage from '../effects/RippleImage';

const DustParticles = lazy(() => import('../effects/DustParticles'));

export default function Home() {
  const waUrl = "https://wa.me/393452201831?text=Buongiorno%2C%20vorrei%20informazioni%20per%20un%20lavoro%20di%20cartongesso%20e%20luce.";

  return (
    <div className="space-y-24 sm:space-y-32 pb-24">
      
      {/* ─── 1. HERO CON POLVERE SOTTILE E ONDULAZIONE ─── */}
      <section 
        className="relative pt-12 sm:pt-20 pb-12 border-b border-[#d9d7d2]/60 overflow-hidden" 
        style={{ position: 'relative' }}
      >
        {/* Polvere sottile in sospensione (Effetto 19) */}
        <Suspense fallback={null}>
          <DustParticles count={160} dotSize={2.5} />
        </Suspense>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Testi Hero */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]/70 block">
                Cartongesso sartoriale &bull; Impianti elettrici &bull; Monza e Brianza
              </span>

              <h1 data-split className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#141414] leading-[1.02]">
                Pareti dritte, luce invisibile.
              </h1>

              <p className="text-base sm:text-lg text-[#141414]/80 leading-relaxed max-w-xl">
                Controsoffitti, velette, gole LED a scomparsa e impianti elettrici civili certificati. 
                Un solo artigiano specializzato per la posa del cartongesso e l'illuminazione, senza intermediari.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link to="/contatti" label="Contatti" className="btn btn--solid">
                  Richiedi preventivo
                </Link>
                <Link to="/lavori" label="Lavori" className="btn">
                  Guarda i lavori
                </Link>
              </div>

              <div className="pt-4 text-xs text-[#141414]/70 flex items-center gap-2">
                <span 
                  className="w-2 h-2 rounded-full inline-block"
                  style={{ backgroundColor: 'var(--accent-yellow)' }}
                  aria-hidden="true"
                />
                <span>Sopralluoghi e preventivi tra Monza, Lesmo e Milano</span>
              </div>
            </div>

            {/* Foto Hero con Ondulazione (Effetto 17) */}
            <div className="lg:col-span-5">
              <div className="border border-[#141414]/20 p-2 bg-[#f4f3f0]">
                <RippleImage
                  src="/images/parete_led_pietra.jpg"
                  alt="Parete in pietra naturale con taglio luce LED verticale a Lesmo"
                  aspectRatio="4 / 3"
                  amp={0.005}
                  className="w-full"
                />
                <div className="mt-2.5 px-1 flex items-baseline justify-between text-xs text-[#141414]/80">
                  <span className="font-medium">Parete in pietra naturale e gola LED radente</span>
                  <span className="text-[11px] text-[#141414]/60">Lesmo (MB)</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 2. TRE LAVORI IN EVIDENZA ─── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-10 pb-4 border-b border-[#d9d7d2]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]/60 block mb-1">
              Selezione cantieri
            </span>
            <h2 data-split className="text-2xl sm:text-4xl font-semibold text-[#141414]">
              Lavori in evidenza
            </h2>
          </div>
          <Link to="/lavori" label="Lavori" className="text-xs font-semibold text-[#141414] hover:underline">
            Tutti i lavori &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Lavoro 1: Reale */}
          <article className="border border-[#d9d7d2] p-3 flex flex-col justify-between bg-[#f4f3f0]">
            <div>
              <div className="overflow-hidden aspect-[4/3] bg-[#d9d7d2] mb-4">
                <img
                  src="/images/parete_led_pietra.jpg"
                  alt="Parete in pietra con gola luminosa LED a Lesmo"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-[11px] uppercase tracking-wider text-[#141414]/60 font-semibold block mb-1">
                Cartongesso &bull; Luce LED
              </span>
              <h3 className="text-base font-semibold text-[#141414] leading-snug">
                Gola luminosa radente su pietra a spacco
              </h3>
              <p className="text-xs text-[#141414]/80 mt-2 leading-relaxed">
                Taglio di luce verticale integrato a raso per valorizzare la roccia naturale all'ingresso.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#d9d7d2]/60 text-[11px] text-[#141414]/60">
              Lesmo (MB)
            </div>
          </article>

          {/* Lavoro 2: Reale */}
          <article className="border border-[#d9d7d2] p-3 flex flex-col justify-between bg-[#f4f3f0]">
            <div>
              <div className="overflow-hidden aspect-[4/3] bg-[#d9d7d2] mb-4">
                <img
                  src="/images/mansarda_cartongesso.jpg"
                  alt="Controsoffitto mansarda con tagli LED inclinati a Monza"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-[11px] uppercase tracking-wider text-[#141414]/60 font-semibold block mb-1">
                Cartongesso &bull; Impianti
              </span>
              <h3 className="text-base font-semibold text-[#141414] leading-snug">
                Riqualificazione sottotetto con tagli luce inclinati
              </h3>
              <p className="text-xs text-[#141414]/80 mt-2 leading-relaxed">
                Falde del tetto rivestite in cartongesso sagomato con profili LED a filo e boiserie acustica.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#d9d7d2]/60 text-[11px] text-[#141414]/60">
              Monza (MB)
            </div>
          </article>

          {/* Lavoro 3: Segnaposto proporzionato */}
          <article className="border border-[#d9d7d2] p-3 flex flex-col justify-between bg-[#f4f3f0]">
            <div>
              <div className="overflow-hidden aspect-[4/3] bg-[#d9d7d2] mb-4">
                {/* TODO: Inserire foto reale controsoffitto open space */}
                <img
                  src="/images/placeholder_controsoffitto.svg"
                  alt="Controsoffitto open space e veletta perimetrale"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-[11px] uppercase tracking-wider text-[#141414]/60 font-semibold block mb-1">
                Cartongesso d'arredo
              </span>
              <h3 className="text-base font-semibold text-[#141414] leading-snug">
                Controsoffitto open space con veletta perimetrale
              </h3>
              <p className="text-xs text-[#141414]/80 mt-2 leading-relaxed">
                Ribassamento geometrico per alloggiare illuminazione indiretta e isolare acusticamente il living.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#d9d7d2]/60 text-[11px] text-[#141414]/60">
              Monza e Brianza
            </div>
          </article>

        </div>
      </section>

      {/* ─── 3. SLIDER PRIMA / DOPO (EFFETTO 7) ─── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]/60 block mb-1">
            Confronto fotografico
          </span>
          <h2 data-split className="text-2xl sm:text-4xl font-semibold text-[#141414]">
            Prima e dopo i lavori
          </h2>
          <p className="text-xs sm:text-sm text-[#141414]/70 mt-2 max-w-md mx-auto">
            Trascina il cursore per osservare la precisione dei tagli e la resa della luce radente.
          </p>
        </div>

        <div className="border border-[#141414]/20 p-2 bg-[#f4f3f0]">
          <BeforeAfterSlider
            beforeSrc="/images/prima_cantiere.svg"
            beforeAlt="Parete allo stato grezzo prima dell'intervento"
            afterSrc="/images/parete_led_pietra.jpg"
            afterAlt="Parete con pietra naturale e gola LED radente ultimata"
            beforeTag="Prima"
            afterTag="Dopo"
            aspectRatio="4 / 3"
          />
        </div>
      </section>

      {/* ─── 4. I DUE MESTIERI ─── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="border-t border-b border-[#d9d7d2] py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            <div className="md:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]/60 block mb-1">
                Competenze
              </span>
              <h2 data-split className="text-2xl sm:text-3xl font-semibold text-[#141414]">
                I due mestieri
              </h2>
            </div>

            <div className="md:col-span-8 space-y-6">
              <div className="border-b border-[#d9d7d2]/60 pb-5">
                <h3 className="text-base font-semibold text-[#141414] mb-1">
                  Cartongesso d'arredo
                </h3>
                <p className="text-sm text-[#141414]/80 leading-relaxed">
                  Pareti divisorie ad alto isolamento, controsoffitti sagomati, velette e gole luminose rasate a filo senza imperfezioni.
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#141414] mb-1">
                  Impianti elettrici
                </h3>
                <p className="text-sm text-[#141414]/80 leading-relaxed">
                  Impianti civili a norma, allacciamento strip LED a 24V, dimmerazione e quadri elettrici con dichiarazione di conformità.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 5. COME LAVORO (NUMERATI) ─── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]/60 block mb-1">
            Metodo
          </span>
          <h2 data-split className="text-2xl sm:text-4xl font-semibold text-[#141414]">
            Come lavoro
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Sopralluogo',
              desc: 'Rilievo delle quote sul posto, analisi delle pareti e verifica delle predisposizioni elettriche esistenti.'
            },
            {
              step: '02',
              title: 'Preventivo',
              desc: 'Computo dettagliato con voci chiare per materiali e manodopera, tempi certi di esecuzione e prezzo bloccato.'
            },
            {
              step: '03',
              title: 'Lavori',
              desc: 'Posa orditura metallica, lastre in cartongesso, rasatura Q4, tiraggio linee elettriche e pulizia costante.'
            },
            {
              step: '04',
              title: 'Consegna',
              desc: 'Collaudo di tutte le accensioni LED, verifica dell\'isolamento elettrico e consegna dell\'ambiente finito.'
            }
          ].map((item) => (
            <div key={item.step} className="border border-[#d9d7d2] p-5 bg-[#f4f3f0] flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-[#141414]/40 block mb-3">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#141414] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#141414]/80 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 6. CTA FINALE ─── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="border border-[#141414] p-8 sm:p-14 bg-[#f4f3f0]">
          <h2 data-split className="text-2xl sm:text-4xl font-semibold text-[#141414]">
            Hai un progetto da realizzare?
          </h2>
          <p className="text-xs sm:text-sm text-[#141414]/80 mt-3 max-w-lg mx-auto leading-relaxed">
            Invia una foto della stanza o una piantina. Rispondo direttamente per fissare un sopralluogo tecnico senza impegno.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contatti" label="Contatti" className="btn btn--solid w-full sm:w-auto">
              Richiedi preventivo
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="btn w-full sm:w-auto"
            >
              Scrivi su WhatsApp
            </a>
          </div>

          <p className="text-[11px] text-[#141414]/60 mt-6">
            Operativo a Monza, Lesmo, Vimercate, Arcore, Lissone, Desio e Milano.
          </p>
        </div>
      </section>

    </div>
  );
}
