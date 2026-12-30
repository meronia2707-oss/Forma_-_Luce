import React, { useState } from 'react';

export default function Contatti() {
  const [formData, setFormData] = useState({
    nome: '',
    telefono: '',
    comune: '',
    servizio: 'cartongesso-luce',
    messaggio: '',
  });

  const [invioEseguito, setInvioEseguito] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setInvioEseguito(true);

    const labelsServizio = {
      'cartongesso-luce': 'Cartongesso d\'arredo e gole LED',
      'cartongesso': 'Solo opere in cartongesso',
      'impianto-elettrico': 'Impianto elettrico e corpi illuminanti',
      'ristrutturazione': 'Ristrutturazione completa rapida',
    };

    const testo = 
      `Buongiorno Antonio! Ho inviato una richiesta dal sito Forma & Luce:\n\n` +
      `• Nome: ${formData.nome}\n` +
      `• Telefono: ${formData.telefono}\n` +
      `• Comune: ${formData.comune}\n` +
      `• Tipo intervento: ${labelsServizio[formData.servizio]}\n` +
      (formData.messaggio ? `• Dettagli: ${formData.messaggio}\n\n` : `\n`) +
      `Vorrei fissare un sopralluogo tecnico senza impegno.`;

    const url = `https://wa.me/393452201831?text=${encodeURIComponent(testo)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-20 pb-28">
      
      {/* Intestazione */}
      <header className="border-b border-[#d9d7d2] pb-10">
        <p className="text-xs text-[#141414]/60 font-normal tracking-wide mb-2">
          Richiesta informazioni &bull; Preventivi
        </p>
        <h1 data-split className="font-serif italic text-3xl sm:text-5xl lg:text-6xl font-normal text-[#141414]">
          Parla con l'artigiano.
        </h1>
        <p className="text-sm sm:text-base text-[#141414]/75 mt-3.5 max-w-2xl leading-relaxed font-sans">
          Nessun centralino o venditore intermediario. Parli direttamente con il titolare per concordare il sopralluogo tecnico sul posto.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Canali diretti e Dati */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="border border-[#d9d7d2] p-8 bg-[#f4f3f0] interactive-card space-y-6">
            <h2 className="font-serif italic text-2xl font-normal text-[#141414]">
              Riferimenti diretti.
            </h2>

            <div className="space-y-5 text-xs font-sans">
              <div>
                <span className="text-[#141414]/50 block mb-1 uppercase font-mono tracking-wider text-[11px]">
                  Telefono &bull; Chiamate dirette
                </span>
                <a 
                  href="tel:3452201831" 
                  className="text-base font-semibold text-[#141414] hover-underline-reveal"
                >
                  345 220 1831
                </a>
              </div>

              <div>
                <span className="text-[#141414]/50 block mb-1 uppercase font-mono tracking-wider text-[11px]">
                  WhatsApp Rapido
                </span>
                <a 
                  href="https://wa.me/393452201831?text=Buongiorno%2C%20vorrei%20informazioni%20per%20un%20preventivo." 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-base font-semibold text-[#141414] hover-underline-reveal block"
                >
                  Apri chat WhatsApp &rarr;
                </a>
                <span className="text-[#141414]/55 text-[11px] mt-1 block">
                  Risposta diretta entro poche ore
                </span>
              </div>

              <div>
                <span className="text-[#141414]/50 block mb-1 uppercase font-mono tracking-wider text-[11px]">
                  Posta elettronica
                </span>
                <a 
                  href="mailto:[EMAIL]" 
                  className="text-sm font-semibold text-[#141414] hover-underline-reveal"
                >
                  [EMAIL]
                </a>
              </div>
            </div>
          </div>

          <div className="border border-[#d9d7d2] p-8 bg-[#f4f3f0] interactive-card space-y-4 text-xs font-sans">
            <h3 className="font-serif text-lg font-medium text-[#141414]">
              Zona di intervento &bull; Orari
            </h3>
            
            <p className="text-[#141414]/80 leading-relaxed">
              Attivo principalmente nei comuni di <strong>Monza, Lesmo, Vimercate, Arcore, Lissone, Desio, Sesto San Giovanni</strong> e area <strong>Milano Nord/Est</strong>.
            </p>

            <div className="pt-3 border-t border-[#d9d7d2]/70 space-y-1.5 text-[#141414]/70 font-mono text-[11px]">
              <p>Lunedì – Venerdì: 08:00 – 18:30</p>
              <p>Sabato: 08:30 – 13:00 (Sopralluoghi)</p>
              <p>Domenica: Chiuso</p>
            </div>
          </div>

        </div>

        {/* Modulo di contatto */}
        <div className="lg:col-span-7">
          <div className="border border-[#141414] p-5 sm:p-12 bg-[#f4f3f0] interactive-card">
            <h2 className="font-serif italic text-2xl sm:text-3xl font-normal text-[#141414] mb-2">
              Richiedi stima o sopralluogo.
            </h2>
            <p className="text-xs text-[#141414]/75 mb-8 leading-relaxed font-sans">
              Compila i campi: il messaggio viene formattato automaticamente e aperto in WhatsApp per fissare la data del sopralluogo tecnico.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5 font-sans">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label htmlFor="nome" className="block text-xs font-semibold text-[#141414] mb-1.5">
                    Nome e cognome *
                  </label>
                  <input
                    id="nome"
                    type="text"
                    required
                    placeholder="Mario Rossi"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="w-full px-4 py-3 text-base sm:text-xs bg-white border border-[#d9d7d2] rounded-[2px] focus:border-[#141414] outline-none text-[#141414]"
                  />
                </div>

                <div>
                  <label htmlFor="telefono" className="block text-xs font-semibold text-[#141414] mb-1.5">
                    Numero di telefono *
                  </label>
                  <input
                    id="telefono"
                    type="tel"
                    required
                    placeholder="333 1234567"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    className="w-full px-4 py-3 text-base sm:text-xs bg-white border border-[#d9d7d2] rounded-[2px] focus:border-[#141414] outline-none text-[#141414]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label htmlFor="comune" className="block text-xs font-semibold text-[#141414] mb-1.5">
                    Comune o zona dell'immobile *
                  </label>
                  <input
                    id="comune"
                    type="text"
                    required
                    placeholder="es. Monza, Lesmo, Milano..."
                    value={formData.comune}
                    onChange={(e) => setFormData({ ...formData, comune: e.target.value })}
                    className="w-full px-4 py-3 text-base sm:text-xs bg-white border border-[#d9d7d2] rounded-[2px] focus:border-[#141414] outline-none text-[#141414]"
                  />
                </div>

                <div>
                  <label htmlFor="servizio" className="block text-xs font-semibold text-[#141414] mb-1.5">
                    Tipologia di intervento
                  </label>
                  <select
                    id="servizio"
                    value={formData.servizio}
                    onChange={(e) => setFormData({ ...formData, servizio: e.target.value })}
                    className="w-full px-4 py-3 text-base sm:text-xs bg-white border border-[#d9d7d2] rounded-[2px] focus:border-[#141414] outline-none text-[#141414]"
                  >
                    <option value="cartongesso-luce">Cartongesso d'arredo e Gole LED</option>
                    <option value="cartongesso">Solo opere in cartongesso</option>
                    <option value="impianto-elettrico">Impianto elettrico e corpi illuminanti</option>
                    <option value="ristrutturazione">Ristrutturazione rapida</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="messaggio" className="block text-xs font-semibold text-[#141414] mb-1.5">
                  Descrizione dell'idea o misure indicative
                </label>
                <textarea
                  id="messaggio"
                  rows="3"
                  placeholder="es. Vorrei realizzare una veletta con taglio LED nel soggiorno di circa 30 mq..."
                  value={formData.messaggio}
                  onChange={(e) => setFormData({ ...formData, messaggio: e.target.value })}
                  className="w-full px-4 py-3 text-base sm:text-xs bg-white border border-[#d9d7d2] rounded-[2px] focus:border-[#141414] outline-none text-[#141414]"
                ></textarea>
              </div>

              {/* Casella di consenso privacy obbligatoria */}
              <div className="p-3.5 bg-[#fdfdfb] border border-[#d9d7d2] rounded-[2px]">
                <label className="flex items-start gap-3 cursor-pointer text-xs text-[#141414]/85 leading-relaxed font-sans">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 h-4 w-4 rounded border-[#d9d7d2] text-[#141414] focus:ring-[#141414] cursor-pointer"
                  />
                  <span>
                    Ho letto l'<a href="/privacy" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('app:navigate', { detail: { to: '/privacy', label: 'Privacy' } })); }} className="underline font-semibold text-[#141414] hover:text-[#141414]/80">Informativa sulla Privacy</a> e acconsento al trattamento dei dati inviati per ricontatto e sopralluogo (GDPR). *
                  </span>
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn btn--solid w-full text-center py-3.5 text-xs uppercase tracking-wider"
                >
                  Invia richiesta su WhatsApp
                </button>
              </div>

              {invioEseguito && (
                <p className="text-[11px] text-[#141414]/70 text-center pt-2">
                  La finestra di WhatsApp si è aperta con il messaggio pronto. Se non visualizzi la chat, verifica le impostazioni popup del browser.
                </p>
              )}

              <p className="text-[11px] text-[#141414]/50 pt-2 border-t border-[#d9d7d2]/70 leading-relaxed">
                I dati inviati vengono utilizzati unicamente per rispondere alla richiesta, nel pieno rispetto della normativa privacy. Zero spam o telemarketing.
              </p>

            </form>
          </div>
        </div>

      </div>

    </div>
  );
}
