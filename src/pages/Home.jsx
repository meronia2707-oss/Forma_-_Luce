import React, { lazy, Suspense } from 'react';
import Link from '../components/Link';
import ProjectCard from '../components/ProjectCard';
import AccendiStanza from '../components/AccendiStanza';
import RippleImage from '../effects/RippleImage';
import { scrollTo } from '../hooks/useLenis';

const DustParticles = lazy(() => import('../effects/DustParticles'));

export default function Home() {
  const waUrl = "https://wa.me/393452201831?text=Buongiorno%2C%20vorrei%20informazioni%20per%20un%20lavoro%20di%20cartongesso%20e%20luce.";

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
      anno: '2026',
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
      anno: '2026',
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
      anno: '2026',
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
      anno: '2026',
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
      anno: '2026',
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
      anno: '2026',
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
      anno: '2026',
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
      anno: '2026',
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 md:space-y-32 pb-24 sm:pb-28">
      
      {/* ─── 1. HERO CON POLVERE SOTTILE E TIPOGRAFIA EDITORIALE (STILE SAMPLE) ─── */}
      <section 
        className="relative pt-16 sm:pt-24 pb-16 border-b border-[#d9d7d2]/70 overflow-hidden" 
        style={{ position: 'relative' }}
      >
        {/* Polvere sottile in sospensione (Effetto 19) */}
        <Suspense fallback={null}>
          <DustParticles count={150} dotSize={2.5} />
        </Suspense>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="space-y-8 sm:space-y-10">
            
            {/* Scritta piccola sopra (stile 'For commissions, collaborations...') */}
            <p className="text-xs sm:text-sm text-[#141414]/60 font-normal tracking-wide">
              Per ristrutturazioni e lavori su misura.
            </p>

            {/* Titoli grandi editoriali a tutta larghezza in corsivo Cormorant Garamond */}
            <div className="space-y-2 sm:space-y-4">
              <span className="block font-serif italic text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-normal text-[#141414]/50 leading-[1.1]">
                Hai uno spazio in mente?
              </span>
              <h1 data-split className="font-serif italic text-4xl sm:text-6xl md:text-8xl lg:text-[104px] font-normal text-[#141414] leading-[1.02] sm:leading-[0.98] tracking-[-0.02em]">
                Diamo forma alla tua casa.
              </h1>
            </div>

            {/* SOTTO: Slogan secondario a tutta larghezza in sans pulito ed editoriale */}
            <div className="pt-2 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-baseline border-t border-[#d9d7d2]/60">
              <div className="md:col-span-5">
                <p className="text-base sm:text-xl md:text-2xl font-medium text-[#141414] leading-snug">
                  Cartongesso, impianti elettrici e ristrutturazioni rapide.
                </p>
              </div>
              <div className="md:col-span-7">
                <p className="text-xs sm:text-sm text-[#141414]/75 leading-relaxed max-w-2xl font-sans">
                  Controsoffitti su misura, velette e gole LED a scomparsa totale. 
                  Un solo artigiano specializzato per la struttura e l'impiantistica tra Monza, Brianza e Milano.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-5">
              <Link to="/preventivo" label="Preventivo" className="btn btn--solid uppercase tracking-wider text-xs px-8 py-3.5 text-center justify-center">
                Richiedi preventivo
              </Link>
              <button
                type="button"
                onClick={() => scrollTo('#lavori')}
                className="btn uppercase tracking-wider text-xs px-8 py-3.5 hover-underline-reveal cursor-pointer text-center justify-center"
              >
                Guarda i lavori
              </button>
              <span className="text-[11px] font-mono text-[#141414]/50 pl-1 text-center sm:text-left">
                Sopralluoghi e preventivi trasparenti senza intermediari
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 2. ESPERIENZA IMMERSIVA: ACCENDI LA STANZA (SUBITO DOPO HERO) ─── */}
      <AccendiStanza />

      {/* ─── 3. PORTFOLIO REALIZZAZIONI REALI ─── */}
      <section id="lavori" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12 pb-6 border-b border-[#d9d7d2]">
          <p className="text-xs text-[#141414]/60 font-normal tracking-wide mb-1">
            Portfolio realizzazioni reali
          </p>
          <h2 data-split className="font-serif italic text-3xl sm:text-5xl font-normal text-[#141414]">
            I nostri lavori.
          </h2>
          <p className="text-xs sm:text-sm text-[#141414]/70 mt-2 max-w-lg font-sans">
            Fotografie e dettagli costruttivi di cantieri realizzati tra Monza, Brianza e Milano. Nessun rendering o immagine di repertorio.
          </p>
        </div>

        <div className="pgrid">
          {lavori.map((item) => (
            <ProjectCard
              key={item.id}
              to="/preventivo"
              src={item.foto}
              alt={item.alt}
              category={item.categoriaLabel}
              year={item.anno}
              place={item.luogo}
              title={item.titolo}
              desc={item.desc}
            />
          ))}
        </div>
      </section>

      {/* ─── 4. I DUE MESTIERI ─── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="border-t border-b border-[#d9d7d2] py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            
            <div className="md:col-span-5 space-y-2">
              <p className="text-xs text-[#141414]/60 font-normal tracking-wide">
                Competenze coordinate
              </p>
              <h2 data-split className="font-serif italic text-3xl sm:text-5xl font-normal text-[#141414]">
                I due mestieri, una sola mano.
              </h2>
              <p className="text-xs text-[#141414]/65 pt-2 max-w-sm leading-relaxed">
                Nessun rimpallo di responsabilità: chi costruisce le velette è lo stesso professionista che stende le linee e allaccia i LED.
              </p>
            </div>

            <div className="md:col-span-7 space-y-6">
              <div className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] interactive-card">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/50 block mb-1">Disciplina A</span>
                <h3 className="font-serif text-xl font-medium text-[#141414] mb-1.5">
                  Cartongesso d'arredo e rasatura Q4
                </h3>
                <p className="text-xs sm:text-sm text-[#141414]/80 leading-relaxed">
                  Pareti divisorie ad alto potere fonoisolante, controsoffitti sagomati, velette e gole luminose complanari senza la minima giunzione visibile.
                </p>
              </div>

              <div className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] interactive-card">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/50 block mb-1">Disciplina B</span>
                <h3 className="font-serif text-xl font-medium text-[#141414] mb-1.5">
                  Impianti elettrici civili e illuminazione LED
                </h3>
                <p className="text-xs sm:text-sm text-[#141414]/80 leading-relaxed">
                  Impianti civili a norma, allacciamento strip LED professionali a 24V, dimmerazione domotica e quadri elettrici con dichiarazione di conformità.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 5. COME LAVORO ─── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <p className="text-xs text-[#141414]/60 font-normal tracking-wide mb-1">
            Metodo di lavoro
          </p>
          <h2 data-split className="font-serif italic text-3xl sm:text-5xl font-normal text-[#141414]">
            Il nostro metodo.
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
                <span className="font-serif text-2xl text-[#141414]/40 block mb-4">
                  {item.step}.
                </span>
                <h3 className="font-serif text-lg font-medium text-[#141414] mb-2">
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
        <div className="border border-[#141414] p-6 sm:p-14 bg-[#f4f3f0] interactive-card">
          <p className="text-xs text-[#141414]/60 font-normal tracking-wide mb-2">
            Inizia da qui
          </p>
          <h2 data-split className="font-serif italic text-2xl sm:text-4xl md:text-5xl font-normal text-[#141414]">
            Diamo vita al tuo progetto.
          </h2>
          <p className="text-xs sm:text-sm text-[#141414]/75 mt-3 max-w-lg mx-auto leading-relaxed">
            Invia una foto della stanza o una piantina. Rispondo direttamente per fissare un sopralluogo tecnico senza impegno.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Link to="/preventivo" label="Preventivo" className="btn btn--solid w-full sm:w-auto uppercase tracking-wider text-xs px-8 py-3.5 text-center justify-center">
              Richiedi preventivo
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="btn w-full sm:w-auto uppercase tracking-wider text-xs px-8 py-3.5 hover-underline-reveal text-center justify-center"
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
