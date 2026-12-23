import React, { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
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
      foto: '/images/mansarda_cartongesso.jpg',
      alt: 'Controsoffitto mansarda con tagli LED inclinati a Monza',
    },
    {
      id: 'pietra-lesmo',
      categoria: 'entrambi',
      categoriaLabel: 'Cartongesso & Luce',
      titolo: 'Parete in pietra naturale e gola LED verticale',
      desc: 'Taglio di luce verticale radente per evidenziare le venature materiche della roccia viva all\'ingresso.',
      luogo: 'Lesmo (MB)',
      foto: '/images/parete_led_pietra.jpg',
      alt: 'Parete in pietra con gola luminosa LED a Lesmo',
    },
    {
      id: 'gradinata-led-esterni',
      categoria: 'impianti',
      categoriaLabel: 'Illuminazione architetturale',
      titolo: 'Gradinata d\'ingresso e segnapasso LED a raso',
      desc: 'Posa e allacciamento faretti da incasso calpestabili nei gradini esterni per un effetto sospeso e guida visiva in notturna.',
      luogo: 'Arcore (MB)',
      foto: '/images/gradinata_led_esterni.jpg',
      alt: 'Gradinata villa illuminata con segnapasso LED incassati ad Arcore',
    },
    {
      id: 'villa-esterni-notturna',
      categoria: 'impianti',
      categoriaLabel: 'Illuminotecnica esterna',
      titolo: 'Illuminazione architetturale facciata e vialetto villa',
      desc: 'Studio illuminotecnico per esterni con fasci radenti sulla facciata, valorizzazione del verde e linea segnapasso coordinata.',
      luogo: 'Arcore (MB)',
      foto: '/images/villa_esterni_notturna.jpg',
      alt: 'Illuminazione notturna facciata villa e viale d\'accesso ad Arcore',
    },
    {
      id: 'camera-mansarda-testiera',
      categoria: 'cartongesso',
      categoriaLabel: 'Cartongesso d\'arredo',
      titolo: 'Testiera letto divisoria in cartongesso e sospensioni',
      desc: 'Struttura autoportante rasata a gesso con veletta luminosa superiore e discesa di lampade tubolari integrate sui comodini.',
      luogo: 'Desio (MB)',
      foto: '/images/camera_mansarda_testiera.jpg',
      alt: 'Testiera letto in cartongesso con veletta LED e lampade a sospensione a Desio',
    },
    {
      id: 'sala-pranzo-taglio-led',
      categoria: 'entrambi',
      categoriaLabel: 'Cartongesso & Luce',
      titolo: 'Taglio di luce lineare LED a scomparsa e applique a raso',
      desc: 'Profilo perimetrale incassato complanare nel controsoffitto e punti luce a parete con applique a bi-emissione calibrata.',
      luogo: 'Vimercate (MB)',
      foto: '/images/sala_pranzo_taglio_led.jpg',
      alt: 'Sala da pranzo con profilo LED lineare incassato e applique a Vimercate',
    },
    {
      id: 'corridoio-veletta-faretti',
      categoria: 'cartongesso',
      categoriaLabel: 'Cartongesso d\'arredo',
      titolo: 'Veletta ribassata con faretti LED orientabili radenti',
      desc: 'Ribassamento geometrico d\'ingresso con alloggiamento faretti a cono di luce radente per valorizzare quadri e finiture materiche.',
      luogo: 'Lissone (MB)',
      foto: '/images/corridoio_veletta_faretti.jpg',
      alt: 'Veletta in cartongesso d\'ingresso con faretti LED a cono radente a Lissone',
    },
    {
      id: 'armadiatura-sottofalda-led',
      categoria: 'entrambi',
      categoriaLabel: 'Cartongesso & Luce',
      titolo: 'Boiserie sagomata a listelli e gola LED inclinata',
      desc: 'Chiusura vano sottofalda con boiserie scura a listelli acustici e taglio di luce continuo che segue l\'andamento del tetto.',
      luogo: 'Monza (MB)',
      foto: '/images/armadiatura_sottofalda_led.jpg',
      alt: 'Chiusura sottofalda con boiserie scura e profilo LED inclinato a Monza',
    },
  ];

  const lavoriFiltrati = filter === 'tutti' 
    ? lavori 
    : lavori.filter(l => {
        if (filter === 'entrambi') return l.categoria === 'entrambi';
        return l.categoria === filter || l.categoria === 'entrambi';
      });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-20 pb-28">
      
      {/* Intestazione Pagina */}
      <header className="border-b border-[#d9d7d2] pb-10">
        <p className="text-xs text-[#141414]/60 font-normal tracking-wide mb-2">
          Portfolio realizzazioni
        </p>
        <h1 data-split className="font-serif italic text-3xl sm:text-5xl lg:text-6xl font-normal text-[#141414]">
          Lavori e cantieri reali.
        </h1>
        <p className="text-sm sm:text-base text-[#141414]/75 mt-3.5 max-w-2xl leading-relaxed font-sans">
          Fotografie e dettagli costruttivi di lavorazioni eseguite da Antonio Serratore tra Monza, Brianza e Milano. Nessun rendering o immagine di repertorio.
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
              className={`text-xs uppercase tracking-wider px-4 py-2.5 border transition-all duration-300 font-sans ${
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

      {/* Griglia Lavori con Effetto Hover Inset Clip-Path e Ripple */}
      <section aria-label="Galleria lavori">
        <div className="pgrid">
          {lavoriFiltrati.map((l) => (
            <ProjectCard
              key={l.id}
              to="/preventivo"
              src={l.foto}
              alt={l.alt}
              category={l.categoriaLabel}
              year="2026"
              place={l.luogo}
              title={l.titolo}
              desc={l.desc}
            />
          ))}
        </div>
      </section>

      {/* Box Richiesta Preventivo */}
      <div className="border border-[#141414] p-10 sm:p-14 text-center max-w-2xl mx-auto interactive-card">
        <p className="text-xs text-[#141414]/60 font-normal tracking-wide mb-1">
          Preventivo diretto
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#141414]">
          Vuoi realizzare un intervento simile?
        </h2>
        <p className="text-xs sm:text-sm text-[#141414]/75 mt-2.5 leading-relaxed font-sans">
          Invia foto o misure per ricevere una stima preliminare e concordare un sopralluogo tecnico senza impegno.
        </p>
        <div className="mt-7 flex justify-center">
          <Link to="/preventivo" label="Preventivo" className="btn btn--solid uppercase tracking-wider text-xs px-8 py-3.5">
            Richiedi preventivo gratuito
          </Link>
        </div>
      </div>

    </div>
  );
}
