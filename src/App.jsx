import React, { useState } from 'react';
import { 
  Lightbulb, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  Phone, 
  ChevronRight, 
  CheckCircle2, 
  ArrowRight, 
  Sun, 
  Moon, 
  Ruler, 
  Clock, 
  MapPin, 
  Zap, 
  Check, 
  Send,
  Eye,
  SlidersHorizontal,
  Award,
  ChevronDown
} from 'lucide-react';
import ScrollLightPath from './components/ScrollLightPath';

export default function App() {
  // Hero lighting simulation mode
  const [ambientLight, setAmbientLight] = useState('night'); // 'day' | 'night'
  
  // Track active scroll zone triggered by the glowing light particle
  const [activeZone, setActiveZone] = useState('hero');

  // Interactive Calculator State (4 Steps)
  const [calcStep, setCalcStep] = useState(1);
  const [calcData, setCalcData] = useState({
    service: 'gola-led',
    lighting: 'calda-3000k',
    size: 'open-space',
    room: 'living',
    timing: 'subito',
    propertyState: 'abitato',
    name: '',
    city: '',
    phone: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // FAQ Accordion
  const [openFaq, setOpenFaq] = useState(null);

  const phoneAntonio = "3452201831";
  const waLinkBase = `https://wa.me/39${phoneAntonio}`;

  // WhatsApp Message Generator
  const handleCalculatorSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    const serviceLabels = {
      'gola-led': 'Gole Luminose & Tagli di Luce LED',
      'controsoffitto': 'Controsoffitti Sartoriali & Velette',
      'divisorie': 'Pareti Divisorie Acustiche & Nicchie',
      'ristrutturazione': 'Ristrutturazione Completa Impianto & Cartongesso'
    };

    const lightingLabels = {
      'calda-3000k': 'Luce Calda d\'Atmosfera (2700K - 3000K)',
      'naturale-4000k': 'Luce Naturale Architettonica (4000K)',
      'smart-dimmer': 'Sistema Smart Dimmerabile / Domotica',
      'solo-cartongesso': 'Solo Opere Cartongesso & Rasatura Q4'
    };

    const sizeLabels = {
      'stanza': 'Singola Stanza (< 25 mq)',
      'open-space': 'Zona Giorno / Open Space (25 - 60 mq)',
      'appartamento': 'Intero Appartamento (> 60 mq)'
    };

    const roomLabels = {
      'living': 'Salone / Living',
      'camera': 'Camera da Letto',
      'cucina': 'Cucina',
      'corridoio': 'Ingresso / Corridoio',
      'bagno': 'Bagno'
    };

    const timingLabels = {
      'subito': 'Entro 30 giorni (Priorità)',
      'medio': 'Entro 2-3 mesi',
      'preventivo': 'Valutazione preliminare'
    };

    const stateLabels = {
      'abitato': 'Casa già abitata',
      'cantiere': 'Immobile in ristrutturazione',
      'nuovo': 'Nuova costruzione'
    };

    const text = `Buongiorno Antonio! Ho configurato il mio progetto su Forma & Luce:\n\n` +
      `• Intervento: ${serviceLabels[calcData.service]}\n` +
      `• Luce & Finitura: ${lightingLabels[calcData.lighting]}\n` +
      `• Ambiente: ${roomLabels[calcData.room]} (${sizeLabels[calcData.size]})\n` +
      `• Stato Immobile: ${stateLabels[calcData.propertyState]}\n` +
      `• Tempistiche: ${timingLabels[calcData.timing]}\n` +
      `• Nome: ${calcData.name}\n` +
      `• Città/Zona: ${calcData.city}\n` +
      `• Telefono: ${calcData.phone}\n` +
      (calcData.notes ? `• Note: ${calcData.notes}\n\n` : `\n`) +
      `Vorrei ricevere la conferma della stima e fissare un sopralluogo tecnico gratuito sul posto.`;

    window.open(`${waLinkBase}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#07080B] text-zinc-100 font-sans antialiased relative selection:bg-amber-500/30 selection:text-amber-200 overflow-x-hidden">
      
      {/* ─── SCROLL-TRIGGERED CURVED LIGHT PATH ANIMATION ─── */}
      <ScrollLightPath onZoneChange={setActiveZone} />

      {/* Ambient background glows */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] ambient-glow-amber pointer-events-none z-0 opacity-40"></div>
      <div className="fixed top-1/3 right-10 w-[500px] h-[500px] ambient-glow-cyan pointer-events-none z-0 opacity-30"></div>
      <div className="fixed bottom-1/4 left-10 w-[700px] h-[700px] ambient-glow-amber pointer-events-none z-0 opacity-25"></div>

      {/* ─── HEADER / NAVBAR ─── */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#07080B]/85 border-b border-white/[0.08] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo with Glowing Diode */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/40 flex items-center justify-center relative shadow-[0_0_20px_rgba(245,158,11,0.25)] group-hover:border-amber-400 transition-all">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_#FBBF24]"></span>
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_6px_#38BDF8]"></span>
            </div>
            <div>
              <span className="font-display font-black text-xl sm:text-2xl tracking-tight text-white block leading-none">
                FORMA <span className="text-amber-400 font-normal">&amp;</span> LUCE
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-zinc-400 block mt-1">
                Cartongesso &bull; Gole LED &bull; Monza
              </span>
            </div>
          </a>

          {/* Quick Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <a href="#opere" className="hover:text-amber-400 transition-colors">Opere</a>
            <a href="#cantieri" className="hover:text-amber-400 transition-colors">Cantieri Reali</a>
            <a href="#preventivatore" className="hover:text-amber-400 transition-colors">Configuratore</a>
            <a href="#garanzie" className="hover:text-amber-400 transition-colors">Garanzie</a>
          </nav>

          {/* Direct Contact Button */}
          <div className="flex items-center gap-3">
            <a 
              href={`tel:${phoneAntonio}`}
              className="hidden sm:inline-flex items-center gap-2 text-xs font-bold text-zinc-300 hover:text-white px-3 py-2 rounded-lg border border-white/10 hover:border-white/20 transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>345 220 1831</span>
            </a>

            <a 
              href="#preventivatore"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-display font-black text-xs uppercase tracking-wider shadow-glow-amber transition-all hover:scale-105"
            >
              <span>Richiedi Stima</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </header>

      {/* ─── 1. HERO SECTION (BIG IMPACT, MINIMAL COPY) ─── */}
      <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden pattern-grid-dark z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Big Headlines & Punchy Value */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Architectural badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                <span>ARCHITETTURA DELLA LUCE A MONZA &amp; BRIANZA</span>
              </div>

              {/* Big, Editorial Headline (Outfit Font) */}
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[0.98]">
                LA LUCE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200">
                  SCOLPISCE
                </span> <br />
                LO SPAZIO.
              </h1>

              {/* Short, razor-sharp subtitle */}
              <p className="text-zinc-300 text-base sm:text-xl font-normal max-w-xl leading-relaxed">
                Controsoffitti sartoriali, velette e gole LED a scomparsa totale. Trasformiamo le pareti di casa in sculture luminose senza giunzioni visibili.
              </p>

              {/* 3 Metric Pills */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg pt-2">
                <div className="p-3.5 rounded-2xl bg-[#12151E]/80 border border-white/10 backdrop-blur-md">
                  <span className="font-display font-black text-2xl sm:text-3xl text-amber-400 block leading-none">48H</span>
                  <span className="text-[11px] font-medium text-zinc-400 mt-1 block">Sopralluogo Gratis</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#12151E]/80 border border-white/10 backdrop-blur-md">
                  <span className="font-display font-black text-2xl sm:text-3xl text-sky-400 block leading-none">Q4</span>
                  <span className="text-[11px] font-medium text-zinc-400 mt-1 block">Rasatura Perfetta</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#12151E]/80 border border-white/10 backdrop-blur-md">
                  <span className="font-display font-black text-2xl sm:text-3xl text-white block leading-none">100%</span>
                  <span className="text-[11px] font-medium text-zinc-400 mt-1 block">Prezzo Bloccato</span>
                </div>
              </div>

              {/* CTA Action Bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <a 
                  href="#preventivatore"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-zinc-950 font-display font-black text-sm uppercase tracking-wider shadow-glow-amber hover:scale-105 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-zinc-950" />
                  <span>Configura il Tuo Progetto</span>
                  <ChevronRight className="w-4 h-4 text-zinc-950" />
                </a>

                <a 
                  href="#cantieri"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#12151E] hover:bg-[#181C28] text-zinc-200 border border-white/10 font-bold text-sm transition-all"
                >
                  <Eye className="w-4 h-4 text-amber-400" />
                  <span>Guarda le Realizzazioni</span>
                </a>
              </div>

            </div>

            {/* Right Column: Hero Visualizer with Interactive Light Switch */}
            <div className="lg:col-span-5">
              <div className={`relative rounded-3xl p-3 bg-gradient-to-b from-white/15 via-white/5 to-transparent border border-white/10 backdrop-blur-xl transition-all duration-700 ${
                activeZone === 'hero' ? 'shadow-[0_0_60px_rgba(245,158,11,0.25)] ring-1 ring-amber-500/40' : 'shadow-elevated'
              }`}>
                
                {/* Photo container */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-zinc-950">
                  <img 
                    src="/images/parete_led_pietra.jpg" 
                    alt="Parete pietra a spacco con taglio luce LED radente" 
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      ambientLight === 'night' 
                        ? 'brightness-110 contrast-110 scale-100' 
                        : 'brightness-90 contrast-95 sepia-[0.1]'
                    }`}
                  />

                  {/* Night LED glow overlay */}
                  <div className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
                    ambientLight === 'night' ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background: 'radial-gradient(ellipse at 38% 30%, rgba(245, 158, 11, 0.25) 0%, transparent 60%)'
                  }}
                  ></div>

                  {/* Floating Day/Night Atmosphere Switcher */}
                  <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 p-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20">
                    <button
                      type="button"
                      onClick={() => setAmbientLight('day')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                        ambientLight === 'day' 
                          ? 'bg-white text-zinc-950 shadow-sm' 
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" />
                      <span>Giorno</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAmbientLight('night')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                        ambientLight === 'night' 
                          ? 'bg-amber-400 text-zinc-950 shadow-[0_0_12px_#FBBF24]' 
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" />
                      <span>Notte LED</span>
                    </button>
                  </div>

                  {/* Corner Label */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 block">
                        Cantiere Reale &bull; Lesmo
                      </span>
                      <p className="text-xs font-bold text-white mt-0.5">
                        Parete Pietra Naturale &amp; Gola LED Radente
                      </p>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]"></span>
                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─── 2. SEZIONE OPERE & SCULTURA (4 PILASTRI ESSENZIALI) ─── */}
      <section id="opere" className="py-24 relative border-t border-white/[0.06] bg-[#0A0C12] z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="font-display font-bold text-sm tracking-widest uppercase text-amber-400 block mb-2">
                01 / PRECISIONE SARTORIALE
              </span>
              <h2 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white">
                LE QUATTRO FORME DELLA LUCE.
              </h2>
            </div>
            <p className="text-zinc-400 text-sm sm:text-base max-w-md">
              Dalla gola invisibile alla boiserie acustica. Nessun elemento prefabbricato: ogni profilo è tagliato e sagomato millimetricamente in cantiere.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: 'gole',
                title: 'Gole LED & Tagli di Luce',
                desc: 'Profili in alluminio annegati nel cartongesso a scomparsa totale. La luce scorre a filo senza abbagliare.',
                tag: 'Luce Indiretta'
              },
              {
                id: 'velette',
                title: 'Controsoffitti & Velette',
                desc: 'Ribassamenti geometrici per definire le zone open-space, alloggiare la climatizzazione e isolare acusticamente.',
                tag: 'Isolamento Termoacustico'
              },
              {
                id: 'nicchie',
                title: 'Pareti & Nicchie d\'Arredo',
                desc: 'Librerie monolitiche e tagli incassati nella muratura con retroilluminazione d\'atmosfera calda.',
                tag: 'Cartongesso d\'Arredo'
              },
              {
                id: 'impianti',
                title: 'Impiantistica Integrata',
                desc: 'Un unico interlocutore: posa del cartongesso e allacciamento elettrico certificato a norma di legge.',
                tag: 'Certificazione DM 37/08'
              }
            ].map((p, idx) => (
              <div 
                key={p.id}
                className="group p-6 rounded-3xl bg-[#11141E]/90 border border-white/10 hover:border-amber-400/40 hover:shadow-[0_0_40px_rgba(245,158,11,0.15)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display font-black text-2xl text-zinc-600 group-hover:text-amber-400 transition-colors">
                      0{idx + 1}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                      {p.tag}
                    </span>
                  </div>
                  <h3 className="font-display font-black text-xl text-white group-hover:text-amber-300 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm mt-3 leading-relaxed">
                    {p.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center gap-2 text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
                  <span>Esplora nel configuratore</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── 3. I NOSTRI CANTIERI (LE VERE FOTO TIKTOK RIPULITE) ─── */}
      <section id="cantieri" className="py-24 relative border-t border-white/[0.06] bg-[#07080B] z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="font-display font-bold text-sm tracking-widest uppercase text-amber-400 block mb-2">
                02 / CANTIERI REALI
              </span>
              <h2 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white">
                FOTOGRAFATI SUL POSTO.
              </h2>
            </div>
            <p className="text-zinc-400 text-sm sm:text-base max-w-md">
              Nessun rendering di repertorio. Ecco i cantieri realizzati da Antonio Serratore e dalla sua squadra tra Monza, Brianza e Milano.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* CANTIERE 1: PARETE PIETRA A SPACCO */}
            <div className={`p-6 sm:p-8 rounded-3xl bg-[#11141E]/90 border transition-all duration-700 flex flex-col justify-between ${
              activeZone === 'project-1' 
                ? 'border-amber-400/60 shadow-[0_0_50px_rgba(245,158,11,0.25)] ring-1 ring-amber-500/30' 
                : 'border-white/10 hover:border-white/20'
            }`}>
              <div>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-zinc-950 mb-6 group">
                  <img 
                    src="/images/parete_led_pietra.jpg" 
                    alt="Parete in pietra a spacco con gola LED radente a Lesmo" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md border border-white/20 text-white px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>Lesmo (MB)</span>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-lg border border-amber-400/40 text-[11px] font-bold text-amber-300">
                    Luce 3000K Calda
                  </div>
                </div>

                <h3 className="font-display font-black text-2xl text-white">
                  Parete Materica &amp; Taglio Luce Verticale
                </h3>
                <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">
                  Realizzazione di gola luminosa verticale radente su parete in pietra a spacco naturale. 
                  Il fascio di luce evidenzia le venature scultoree della roccia creando un ingresso di forte impatto scenografico.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 mt-6 pt-6 border-t border-white/[0.08] text-xs font-bold text-zinc-300">
                <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">Gola Rasata a Filo</span>
                <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">Strip LED 24V Alta Resa</span>
                <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">Cartongesso Idrofugo</span>
              </div>
            </div>

            {/* CANTIERE 2: VERA MANSARDA TIKTOK */}
            <div className={`p-6 sm:p-8 rounded-3xl bg-[#11141E]/90 border transition-all duration-700 flex flex-col justify-between ${
              activeZone === 'project-2' 
                ? 'border-sky-400/60 shadow-[0_0_50px_rgba(56,189,248,0.25)] ring-1 ring-sky-500/30' 
                : 'border-white/10 hover:border-white/20'
            }`}>
              <div>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-zinc-950 mb-6 group">
                  <img 
                    src="/images/mansarda_cartongesso.jpg" 
                    alt="Riqualificazione mansarda con tagli LED inclinati e boiserie a Monza" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md border border-white/20 text-white px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    <span>Monza (MB)</span>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-lg border border-sky-400/40 text-[11px] font-bold text-sky-300">
                    Tagli LED Inclinati
                  </div>
                </div>

                <h3 className="font-display font-black text-2xl text-white">
                  Riqualificazione Mansarda &amp; Boiserie Acustica
                </h3>
                <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">
                  Recupero di sottotetto con controsoffittatura sagomata che asseconda le falde del tetto, strip LED lineari a scomparsa integrate a filo, listelli scuri e corridoio verso la camera padronale.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 mt-6 pt-6 border-t border-white/[0.08] text-xs font-bold text-zinc-300">
                <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">Tagli Luce Inclinati</span>
                <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">Bocchette Clima Filomuro</span>
                <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">Boiserie a Listelli</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─── 4. IL PREVENTIVATORE IN 4 PASSI (COMPATTO & DIRETTO) ─── */}
      <section id="preventivatore" className="py-24 relative border-t border-white/[0.06] bg-[#0A0C12] z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-14">
            <span className="font-display font-bold text-xs tracking-widest uppercase text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/30">
              03 / TRASPARENZA IMMEDIATA
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white mt-4">
              CONFIGURA IN 4 PASSAGGI.
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-xl mx-auto">
              Seleziona cosa vuoi realizzare: riceverai la stima di mercato e potrai fissare il sopralluogo tecnico gratuito sul posto.
            </p>
          </div>

          <div className="bg-[#11141E] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-elevated relative overflow-hidden">
            
            {/* Step Indicators */}
            <div className="grid grid-cols-4 gap-2 mb-8 pb-6 border-b border-white/[0.08]">
              {[
                { s: 1, label: 'Intervento' },
                { s: 2, label: 'Luce & Stile' },
                { s: 3, label: 'Ambiente' },
                { s: 4, label: 'Dati & Stima' }
              ].map(({ s, label }) => (
                <div key={s} className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-display font-black text-xs transition-all ${
                    calcStep === s 
                      ? 'bg-amber-400 text-zinc-950 shadow-[0_0_15px_#FBBF24]' 
                      : calcStep > s 
                        ? 'bg-zinc-800 text-amber-400 border border-amber-400/30' 
                        : 'bg-zinc-900 text-zinc-500 border border-white/5'
                  }`}>
                    {calcStep > s ? <Check className="w-3.5 h-3.5" /> : s}
                  </div>
                  <span className={`text-[11px] font-bold uppercase tracking-wider hidden sm:inline ${
                    calcStep === s ? 'text-white' : 'text-zinc-500'
                  }`}>
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Step 1: Intervento */}
            {calcStep === 1 && (
              <div className="space-y-6">
                <h3 className="font-display font-black text-xl text-white">
                  1. Quale tipologia di lavoro desideri realizzare?
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    { id: 'gola-led', title: 'Gole Luminose & Tagli LED', desc: 'Profili a scomparsa per luce indiretta perimetrale o lineare' },
                    { id: 'controsoffitto', title: 'Controsoffitti & Velette', desc: 'Ribassamenti sagomati, isolamento termoacustico o climatizzazione' },
                    { id: 'divisorie', title: 'Pareti & Nicchie d\'Arredo', desc: 'Pareti divisorie, cabine armadio o librerie su disegno a filo' },
                    { id: 'ristrutturazione', title: 'Ristrutturazione Completa', desc: 'Rifacimento totale impianti elettrici, cartongesso e finiture' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCalcData({ ...calcData, service: item.id })}
                      className={`text-left p-5 rounded-2xl border transition-all ${
                        calcData.service === item.id 
                          ? 'border-amber-400 bg-[#161B28] shadow-[0_0_25px_rgba(245,158,11,0.2)] ring-1 ring-amber-400/40' 
                          : 'border-white/10 bg-[#0E1017] hover:border-white/25 hover:bg-[#131620]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-sm text-white">{item.title}</span>
                        {calcData.service === item.id && (
                          <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{item.desc}</p>
                    </button>
                  ))}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setCalcStep(2)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display font-black text-xs uppercase tracking-wider shadow-glow-amber transition-all"
                  >
                    <span>Continua a Luce &amp; Stile</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Luce & Finiture */}
            {calcStep === 2 && (
              <div className="space-y-6">
                <h3 className="font-display font-black text-xl text-white">
                  2. Che tipologia di illuminazione e finitura preferisci?
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    { id: 'calda-3000k', title: 'Luce Calda d\'Atmosfera (2700K - 3000K)', desc: 'Tonalità morbida e accogliente per living, camere e pareti in pietra' },
                    { id: 'naturale-4000k', title: 'Luce Naturale Architettonica (4000K)', desc: 'Illuminazione neutra, nitida e contemporanea per cucine e bagni' },
                    { id: 'smart-dimmer', title: 'Sistema Smart Dimmerabile / Domotica', desc: 'Regolazione intensità da pulsanti a sfioro o smartphone' },
                    { id: 'solo-cartongesso', title: 'Solo Cartongesso & Rasatura Q4', desc: 'Opere murarie lisce pronte per la pittura, senza strip LED' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCalcData({ ...calcData, lighting: item.id })}
                      className={`text-left p-5 rounded-2xl border transition-all ${
                        calcData.lighting === item.id 
                          ? 'border-amber-400 bg-[#161B28] shadow-[0_0_25px_rgba(245,158,11,0.2)] ring-1 ring-amber-400/40' 
                          : 'border-white/10 bg-[#0E1017] hover:border-white/25 hover:bg-[#131620]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-sm text-white">{item.title}</span>
                        {calcData.lighting === item.id && (
                          <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{item.desc}</p>
                    </button>
                  ))}
                </div>

                <div className="pt-4 flex justify-between items-center border-t border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => setCalcStep(1)}
                    className="text-xs font-bold text-zinc-400 hover:text-white"
                  >
                    &larr; Indietro
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcStep(3)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display font-black text-xs uppercase tracking-wider shadow-glow-amber transition-all"
                  >
                    <span>Continua ad Ambienti</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Ambienti & Metratura */}
            {calcStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-black text-xl text-white">
                    3. Qual è l'ambiente e la dimensione dell'intervento?
                  </h3>

                  <p className="text-xs text-zinc-400 mt-1 mb-3.5">
                    Seleziona l'ambiente principale:
                  </p>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-6">
                    {[
                      { id: 'living', label: 'Salone / Living' },
                      { id: 'camera', label: 'Camera' },
                      { id: 'cucina', label: 'Cucina' },
                      { id: 'corridoio', label: 'Corridoio' },
                      { id: 'bagno', label: 'Bagno' }
                    ].map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setCalcData({ ...calcData, room: r.id })}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                          calcData.room === r.id
                            ? 'bg-amber-400 text-zinc-950 shadow-[0_0_12px_#FBBF24]'
                            : 'bg-[#0E1017] border border-white/10 text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {[
                      { id: 'stanza', title: 'Singola Stanza', desc: 'Fino a 25 mq (camera, bagno, ingresso)' },
                      { id: 'open-space', title: 'Open Space / Living', desc: 'Tra 25 e 60 mq (zona giorno, cucina open)' },
                      { id: 'appartamento', title: 'Intero Appartamento', desc: 'Oltre 60 mq (ristrutturazione globale)' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCalcData({ ...calcData, size: item.id })}
                        className={`text-left p-5 rounded-2xl border transition-all ${
                          calcData.size === item.id 
                            ? 'border-amber-400 bg-[#161B28] shadow-[0_0_25px_rgba(245,158,11,0.2)] ring-1 ring-amber-400/40' 
                            : 'border-white/10 bg-[#0E1017] hover:border-white/25 hover:bg-[#131620]'
                        }`}
                      >
                        <span className="font-display font-bold text-sm text-white block">{item.title}</span>
                        <span className="text-xs text-zinc-400 mt-1 block leading-relaxed">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex justify-between items-center border-t border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => setCalcStep(2)}
                    className="text-xs font-bold text-zinc-400 hover:text-white"
                  >
                    &larr; Indietro
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcStep(4)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display font-black text-xs uppercase tracking-wider shadow-glow-amber transition-all"
                  >
                    <span>Vedi Stima &amp; Invio</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Dati, Stima & Invio WhatsApp */}
            {calcStep === 4 && (
              <form onSubmit={handleCalculatorSubmit} className="space-y-6">
                
                {/* Dynamic live estimate box */}
                <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/15 via-amber-500/10 to-transparent border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 block">
                      Stima Orientativa di Mercato &bull; {calcData.room.toUpperCase()}
                    </span>
                    <p className="font-display font-black text-3xl sm:text-4xl text-amber-300 mt-1">
                      {calcData.size === 'stanza' ? '750€ - 1.400€' : calcData.size === 'open-space' ? '1.500€ - 2.900€' : '3.200€ - 6.500€'}
                    </p>
                    <p className="text-xs text-zinc-400 mt-1">
                      *Include fornitura profili certificati, rasatura Q4 e posa a regola d'arte. Prezzo bloccato confermato al sopralluogo.
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                      <Check className="w-3.5 h-3.5" />
                      Sopralluogo Gratuito
                    </span>
                  </div>
                </div>

                {/* Sub-selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">
                      Inizio lavori desiderato
                    </label>
                    <div className="space-y-2">
                      {[
                        { id: 'subito', label: 'Entro 30 giorni (Prioritario)' },
                        { id: 'medio', label: 'Entro 2-3 mesi' },
                        { id: 'preventivo', label: 'Valutazione preliminare' }
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setCalcData({ ...calcData, timing: t.id })}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                            calcData.timing === t.id 
                              ? 'bg-amber-400 text-zinc-950 shadow-sm' 
                              : 'bg-[#0E1017] border border-white/10 text-zinc-400 hover:border-white/20'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">
                      Stato dell'immobile
                    </label>
                    <div className="space-y-2">
                      {[
                        { id: 'abitato', label: 'Casa già abitata' },
                        { id: 'cantiere', label: 'In ristrutturazione' },
                        { id: 'nuovo', label: 'Nuova costruzione' }
                      ].map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setCalcData({ ...calcData, propertyState: st.id })}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                            calcData.propertyState === st.id 
                              ? 'bg-amber-400 text-zinc-950 shadow-sm' 
                              : 'bg-[#0E1017] border border-white/10 text-zinc-400 hover:border-white/20'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/[0.08]">
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase mb-1.5">
                      Nome &amp; Cognome *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="es. Marco Rossi"
                      value={calcData.name}
                      onChange={(e) => setCalcData({ ...calcData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0E1017] border border-white/10 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-sm text-white outline-none transition-all placeholder:text-zinc-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase mb-1.5">
                      Comune / Zona Lavori *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="es. Monza, Lesmo, Milano Est..."
                      value={calcData.city}
                      onChange={(e) => setCalcData({ ...calcData, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0E1017] border border-white/10 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-sm text-white outline-none transition-all placeholder:text-zinc-600"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-zinc-400 uppercase mb-1.5">
                      Cellulare (per invio stima su WhatsApp) *
                    </label>
                    <input 
                      type="tel" 
                      required
                      placeholder="es. 333 1234567"
                      value={calcData.phone}
                      onChange={(e) => setCalcData({ ...calcData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0E1017] border border-white/10 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-sm text-white outline-none transition-all placeholder:text-zinc-600"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-zinc-400 uppercase mb-1.5">
                      Note o Dettagli del Progetto (Facoltativo)
                    </label>
                    <textarea 
                      rows="2"
                      placeholder="es. Gola LED perimetrale nel soggiorno e veletta sopra l'isola cucina..."
                      value={calcData.notes}
                      onChange={(e) => setCalcData({ ...calcData, notes: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0E1017] border border-white/10 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-sm text-white outline-none transition-all placeholder:text-zinc-600"
                    ></textarea>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => setCalcStep(3)}
                    className="text-xs font-bold text-zinc-400 hover:text-white order-2 sm:order-1"
                  >
                    &larr; Modifica ambienti
                  </button>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-display font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all order-1 sm:order-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Invia Richiesta &amp; Apri su WhatsApp</span>
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>
      </section>

      {/* ─── 5. LE 3 GARANZIE BLINDATE ─── */}
      <section id="garanzie" className="py-24 border-t border-white/[0.06] bg-[#07080B] z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="font-display font-bold text-xs tracking-widest uppercase text-amber-400 block mb-2">
              04 / SICUREZZA TOTALE
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white">
              ZERO SORPRESE.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-[#11141E]/80 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-display font-black text-xl text-white">Prezzo Fisso Bloccato</h3>
                <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">
                  Dopo il sopralluogo tecnico ricevi il computo dettagliato. La cifra stabilita non aumenta di un singolo centesimo a fine cantiere.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-[#11141E]/80 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-display font-black text-xl text-white">Pulizia Cantiere Maniacale</h3>
                <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">
                  Aspiratori industriali durante il taglio e teli protettivi su pavimenti e arredi. Nessun appartamento lasciato coperto di polvere.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-[#11141E]/80 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="font-display font-black text-xl text-white">Un Solo Interlocutore</h3>
                <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">
                  Antonio coordina struttura e corpi illuminanti. Nessun rimpallo di responsabilità tra il cartongessista e l'elettricista.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── 6. BIG CALL TO ACTION ─── */}
      <section className="py-24 border-t border-white/[0.06] bg-gradient-to-b from-[#0A0C12] to-[#07080B] z-10 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-b from-amber-500/10 via-[#11141E] to-[#11141E] border border-amber-500/30 shadow-[0_0_80px_rgba(245,158,11,0.15)]">
            
            <span className="w-3 h-3 rounded-full bg-amber-400 inline-block mb-4 shadow-[0_0_12px_#FBBF24]"></span>
            
            <h2 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
              HAI UN'IDEA PER LA TUA CASA? <br />
              <span className="text-amber-400">ACCENDIAMOLA INSIEME.</span>
            </h2>

            <p className="text-zinc-300 text-sm sm:text-lg max-w-xl mx-auto mt-4 leading-relaxed">
              Invia un messaggio WhatsApp con foto o piantina. Antonio ti risponde in meno di 2 ore per organizzare il sopralluogo gratuito.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href={`${waLinkBase}?text=${encodeURIComponent("Buongiorno Antonio, vorrei informazioni per realizzare cartongesso e gole LED per la mia casa.")}`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 text-zinc-950 font-display font-black text-xs uppercase tracking-wider shadow-glow-amber transition-all hover:scale-105"
              >
                <span>Scrivi ad Antonio su WhatsApp</span>
                <ArrowRight className="w-4 h-4 text-zinc-950" />
              </a>

              <a 
                href={`tel:${phoneAntonio}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider border border-white/10 transition-all"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Chiama 345 220 1831</span>
              </a>
            </div>

            <p className="text-xs text-zinc-500 mt-6 font-medium">
              Operativo a Monza, Lesmo, Vimercate, Arcore, Lissone, Desio, Sesto San Giovanni e Milano Nord/Est.
            </p>

          </div>

        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-12 border-t border-white/[0.06] bg-[#050608] text-xs text-zinc-500 z-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            <span className="font-display font-bold text-white text-sm">FORMA &amp; LUCE</span>
            <span>&bull; Antonio Serratore</span>
          </div>
          <div>
            P.IVA &amp; Impianti Elettrici Certificati &bull; Realizzato per clienti esigenti a Monza e Brianza.
          </div>
        </div>
      </footer>

      {/* ─── FLOATING BOTTOM BAR (MOBILE ONLY) ─── */}
      <div className="fixed bottom-0 left-0 right-0 p-3 bg-[#07080B]/95 backdrop-blur-xl border-t border-white/10 md:hidden z-50 flex gap-2">
        <a 
          href={`tel:${phoneAntonio}`}
          className="flex-1 py-3 rounded-xl bg-zinc-900 border border-white/10 text-white font-bold text-xs flex items-center justify-center gap-2"
        >
          <Phone className="w-3.5 h-3.5 text-amber-400" />
          <span>Chiama</span>
        </a>
        <a 
          href="#preventivatore"
          className="flex-[2] py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-display font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-glow-amber"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Configura Progetto</span>
        </a>
      </div>

    </div>
  );
}
