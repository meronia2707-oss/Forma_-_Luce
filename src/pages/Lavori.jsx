import React, { useState } from 'react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import RippleImage from '../effects/RippleImage';
import Link from '../components/Link';

export default function Lavori() {
  const [filter, setFilter] = useState('tutti'); // 'tutti' | 'cartongesso' | 'impianti' | 'entrambi'

  const categorie = [
    { id: 'tutti', label: 'Tutti' },
    { id: 'cartongesso', label: 'Cartongesso' },
    { id: 'impianti', label: 'Impianti elettrici' },
    { id: 'entrambi', label: 'Entrambi' },
  ];

  const lavori = [
    {
      id: 'mansarda-monza',
      categoria: 'entrambi',
      categoriaLabel: 'Cartongesso & Impianti',
      titolo: 'Riqualificazione sottotetto e tagli LED inclinati',
      desc: 'Controsoffitto sagomato sulle falde del tetto con profili LED a filo, bocchette filomuro e boiserie acustica.',
      luogo: 'Monza (MB)',
      tipo: 'reale',
      foto: '/images/mansarda_cartongesso.jpg',
      alt: 'Controsoffitto mansarda con tagli LED inclinati a Monza',
      ripple: true, // Foto 2 con ondulazione (Effetto 17)
    },
    {
      id: 'pietra-lesmo',
      categoria: 'entrambi',
      categoriaLabel: 'Cartongesso & Luce',
      titolo: 'Parete in pietra naturale e gola LED verticale',
      desc: 'Taglio di luce verticale radente per evidenziare le venature materiche della roccia all\'ingresso.',
      luogo: 'Lesmo (MB)',
      tipo: 'reale',
      foto: '/images/parete_led_pietra.jpg',
      alt: 'Parete in pietra con gola luminosa LED a Lesmo',
      ripple: true, // Foto 3 con ondulazione (Effetto 17 - limite 3 rispettato)
    },
    {
      id: 'controsoffitto-living',
      categoria: 'cartongesso',
      categoriaLabel: 'Cartongesso d\'arredo',
      titolo: 'Controsoffitto open space e veletta perimetrale',
      desc: 'Ribassamento geometrico con alloggiamento per strip LED indiretta e isolamento acustico del solaio.',
      luogo: 'Vimercate (MB)',
      tipo: 'placeholder',
      foto: '/images/placeholder_controsoffitto.svg',
      alt: 'Controsoffitto open space e veletta perimetrale',
      ripple: false,
    },
    {
      id: 'nicchia-salone',
      categoria: 'cartongesso',
      categoriaLabel: 'Cartongesso d\'arredo',
      titolo: 'Nicchia a parete retroilluminata',
      desc: 'Struttura monolitica in cartongesso rasata a filo muro con vani espositivi e luce d\'atmosfera calda.',
      luogo: 'Arcore (MB)',
      tipo: 'placeholder',
      foto: '/images/placeholder_nicchia.svg',
      alt: 'Nicchia d\'arredo retroilluminata',
      ripple: false,
    },
    {
      id: 'quadro-elettrico',
      categoria: 'impianti',
      categoriaLabel: 'Impianti elettrici',
      titolo: 'Rifacimento quadro elettrico e linee dedicate',
      desc: 'Sostituzione centralino, sezionamento linee cucina e climatizzazione, scaricatori di sovratensione.',
      luogo: 'Desio (MB)',
      tipo: 'placeholder',
      foto: '/images/placeholder_quadro.svg',
      alt: 'Quadro elettrico civile certificato',
      ripple: false,
    },
    {
      id: 'illuminazione-binario',
      categoria: 'impianti',
      categoriaLabel: 'Illuminazione architetturale',
      titolo: 'Impianto faretti e binario a incasso',
      desc: 'Posa canali elettrificati integrati nel controsoffitto con proiettori orientabili ad alta resa cromatica.',
      luogo: 'Lissone (MB)',
      tipo: 'placeholder',
      foto: '/images/placeholder_illuminazione.svg',
      alt: 'Binario a incasso nel cartongesso con proiettori LED',
      ripple: false,
    },
  ];

  const lavoriFiltrati = filter === 'tutti' 
    ? lavori 
    : lavori.filter(l => l.categoria === filter || (filter === 'entrambi' && l.categoria === 'entrambi'));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-20 pb-28">
      
      {/* Intestazione Pagina */}
      <header className="border-b border-[#d9d7d2] pb-10">
        <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#141414]/50 block mb-2">
          Portfolio realizzazioni
        </span>
        <h1 data-split className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#141414]">
          Opere &amp; <span className="font-serif italic font-normal text-4xl sm:text-6xl lg:text-7xl">cantieri reali</span>
        </h1>
        <p className="text-sm sm:text-base text-[#141414]/75 mt-3.5 max-w-2xl leading-relaxed">
          Fotografie e dettagli costruttivi di lavorazioni eseguite tra Monza, Brianza e Milano. Nessun rendering o immagine di repertorio.
        </p>

        {/* Filtri */}
        <div className="flex flex-wrap gap-2.5 mt-9" role="tablist" aria-label="Filtra lavori">
          {categorie.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={`text-xs uppercase tracking-wider px-4 py-2.5 border transition-all duration-300 ${
                filter === c.id
                  ? 'bg-[#141414] text-[#f4f3f0] border-[#141414]'
                  : 'bg-transparent text-[#141414]/75 border-[#141414]/20 hover:border-[#141414] hover:text-[#141414]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </header>

      {/* Griglia Lavori */}
      <section aria-label="Galleria lavori">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {lavoriFiltrati.map((l) => (
            <article 
              key={l.id}
              className="border border-[#d9d7d2] p-4 flex flex-col justify-between bg-[#f4f3f0] interactive-card group"
            >
              <div>
                {/* Contenitore Foto */}
                <div className="overflow-hidden aspect-[4/3] bg-[#d9d7d2] mb-5 relative image-zoom-container">
                  {l.ripple ? (
                    <RippleImage
                      src={l.foto}
                      alt={l.alt}
                      aspectRatio="4 / 3"
                      amp={0.005}
                      className="w-full h-full"
                    />
                  ) : (
                    <img
                      src={l.foto}
                      alt={l.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#141414]/60 block mb-1.5">
                  {l.categoriaLabel}
                </span>

                <h2 className="text-base font-semibold text-[#141414] leading-snug group-hover:text-[#141414] transition-colors">
                  {l.titolo}
                </h2>

                <p className="text-xs text-[#141414]/75 mt-2.5 leading-relaxed">
                  {l.desc}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#d9d7d2]/70 text-[11px] font-mono text-[#141414]/50 flex items-center justify-between">
                <span>{l.luogo}</span>
                {l.tipo === 'placeholder' && (
                  <span className="text-[10px] uppercase font-mono text-[#141414]/40">[Foto TODO]</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Sezione Slider Prima / Dopo */}
      <section className="border-t border-[#d9d7d2] pt-16">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#141414]/50 block mb-1">
            Confronto fotografico
          </span>
          <h2 data-split className="text-3xl sm:text-4xl font-semibold text-[#141414]">
            Dalla struttura al <span className="font-serif italic font-normal text-3xl sm:text-5xl">risultato finito</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#141414]/70 mt-2.5">
            La pulizia del taglio, la rasatura a regola d'arte e l'allineamento dei profili LED definiscono il pregio finale.
          </p>
        </div>

        <div className="max-w-3xl mx-auto border border-[#141414]/25 p-2.5 bg-[#f4f3f0] interactive-card">
          <BeforeAfterSlider
            beforeSrc="/images/prima_cantiere.svg"
            beforeAlt="Stato grezzo cantiere"
            afterSrc="/images/parete_led_pietra.jpg"
            afterAlt="Parete pietra e gola LED completata"
            aspectRatio="4 / 3"
          />
        </div>
      </section>

      {/* Box Richiesta Preventivo */}
      <div className="border border-[#141414] p-10 sm:p-14 text-center max-w-2xl mx-auto interactive-card">
        <h2 className="text-2xl font-semibold text-[#141414]">
          Vuoi realizzare un intervento simile nel tuo <span className="font-serif italic font-normal text-3xl">immobile</span>?
        </h2>
        <p className="text-xs sm:text-sm text-[#141414]/75 mt-2.5 leading-relaxed">
          Invia foto o misure per ricevere una stima preliminare e concordare un sopralluogo tecnico senza impegno.
        </p>
        <div className="mt-7 flex justify-center">
          <Link to="/contatti" label="Contatti" className="btn btn--solid uppercase tracking-wider text-xs px-8 py-3.5">
            Richiedi preventivo gratuito
          </Link>
        </div>
      </div>

    </div>
  );
}
