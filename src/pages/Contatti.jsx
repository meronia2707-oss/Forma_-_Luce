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
      'ristrutturazione': 'Ristrutturazione completa',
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16 pb-24">
      
      {/* Intestazione */}
      <header className="border-b border-[#d9d7d2] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]/60 block mb-2">
          Richiesta informazioni e preventivi
        </span>
        <h1 data-split className="text-3xl sm:text-5xl font-semibold text-[#141414]">
          Contatti
        </h1>
        <p className="text-sm sm:text-base text-[#141414]/80 mt-3 max-w-2xl leading-relaxed">
          Nessun centralino o intermediario. Parli direttamente con il titolare per concordare il sopralluogo tecnico.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Canali diretti e Dati */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] space-y-6">
            <h2 className="text-lg font-semibold text-[#141414]">
              Riferimenti diretti
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <span className="text-[#141414]/60 block mb-1 uppercase tracking-wider text-[11px]">
                  Telefono &amp; Chiamate
                </span>
                <a 
                  href="tel:3452201831" 
                  className="text-base font-semibold text-[#141414] hover:underline"
                >
                  345 220 1831
                </a>
              </div>

              <div>
                <span className="text-[#141414]/60 block mb-1 uppercase tracking-wider text-[11px]">
                  WhatsApp Rapido
                </span>
                <a 
                  href="https://wa.me/393452201831?text=Buongiorno%2C%20vorrei%20informazioni%20per%20un%20preventivo." 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-base font-semibold text-[#141414] hover:underline block"
                >
                  Apri chat WhatsApp &rarr;
                </a>
                <span className="text-[#141414]/60 text-[11px] mt-0.5 block">
                  Risposta diretta entro poche ore
                </span>
              </div>

              <div>
                <span className="text-[#141414]/60 block mb-1 uppercase tracking-wider text-[11px]">
                  Posta elettronica
                </span>
                <a 
                  href="mailto:[EMAIL]" 
                  className="text-sm font-semibold text-[#141414] hover:underline"
                >
                  [EMAIL]
                </a>
              </div>
            </div>
          </div>

          <div className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] space-y-4 text-xs">
            <h3 className="font-semibold text-sm text-[#141414]">
              Zona di intervento &bull; Orari
            </h3>
            
            <p className="text-[#141414]/80 leading-relaxed">
              Attivo principalmente nei comuni di <strong>Monza, Lesmo, Vimercate, Arcore, Lissone, Desio, Sesto San Giovanni</strong> e area <strong>Milano Nord/Est</strong>.
            </p>

            <div className="pt-2 border-t border-[#d9d7d2]/60 space-y-1 text-[#141414]/70">
              <p>Lunedì – Venerdì: 08:00 – 18:30</p>
              <p>Sabato: 08:30 – 13:00 (Sopralluoghi)</p>
              <p>Domenica: Chiuso</p>
            </div>
          </div>

        </div>

        {/* Modulo di contatto (100% funzionante via WhatsApp / mailto senza backend finto) */}
        <div className="lg:col-span-7">
          <div className="border border-[#141414] p-6 sm:p-10 bg-[#f4f3f0]">
            <h2 className="text-xl font-semibold text-[#141414] mb-2">
              Richiedi preventivo o sopralluogo
            </h2>
            <p className="text-xs text-[#141414]/80 mb-6 leading-relaxed">
              Compila i campi: il messaggio verrà preparato e inviato direttamente su WhatsApp per fissare la data del sopralluogo.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nome" className="block text-xs font-semibold text-[#141414] mb-1">
                    Nome e cognome *
                  </label>
                  <input
                    id="nome"
                    type="text"
                    required
                    placeholder="Mario Rossi"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#d9d7d2] rounded-[2px] focus:border-[#141414] outline-none text-[#141414]"
                  />
                </div>

                <div>
                  <label htmlFor="telefono" className="block text-xs font-semibold text-[#141414] mb-1">
                    Numero di telefono *
                  </label>
                  <input
                    id="telefono"
                    type="tel"
                    required
                    placeholder="333 1234567"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#d9d7d2] rounded-[2px] focus:border-[#141414] outline-none text-[#141414]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="comune" className="block text-xs font-semibold text-[#141414] mb-1">
                    Comune o zona dell'immobile *
                  </label>
                  <input
                    id="comune"
                    type="text"
                    required
                    placeholder="es. Monza, Lesmo, Milano..."
                    value={formData.comune}
                    onChange={(e) => setFormData({ ...formData, comune: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#d9d7d2] rounded-[2px] focus:border-[#141414] outline-none text-[#141414]"
                  />
                </div>

                <div>
                  <label htmlFor="servizio" className="block text-xs font-semibold text-[#141414] mb-1">
                    Tipologia di lavoro
                  </label>
                  <select
                    id="servizio"
                    value={formData.servizio}
                    onChange={(e) => setFormData({ ...formData, servizio: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#d9d7d2] rounded-[2px] focus:border-[#141414] outline-none text-[#141414]"
                  >
                    <option value="cartongesso-luce">Cartongesso d'arredo &amp; Gole LED</option>
                    <option value="cartongesso">Solo opere in cartongesso</option>
                    <option value="impianto-elettrico">Impianto elettrico &amp; corpi illuminanti</option>
                    <option value="ristrutturazione">Ristrutturazione completa</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="messaggio" className="block text-xs font-semibold text-[#141414] mb-1">
                  Descrizione del lavoro o dimensioni indicative
                </label>
                <textarea
                  id="messaggio"
                  rows="3"
                  placeholder="es. Vorrei realizzare una veletta con taglio LED nel soggiorno di circa 30 mq..."
                  value={formData.messaggio}
                  onChange={(e) => setFormData({ ...formData, messaggio: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#d9d7d2] rounded-[2px] focus:border-[#141414] outline-none text-[#141414]"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn btn--solid w-full text-center py-3 text-xs"
                >
                  Invia richiesta su WhatsApp
                </button>
              </div>

              {invioEseguito && (
                <p className="text-[11px] text-[#141414]/70 text-center pt-2">
                  La finestra di WhatsApp si è aperta con il messaggio formattato. Se non visualizzi la chat, verifica le impostazioni dei popup o clicca sui riferimenti diretti a sinistra.
                </p>
              )}

              <p className="text-[11px] text-[#141414]/60 pt-2 border-t border-[#d9d7d2]/60">
                I dati inviati vengono utilizzati esclusivamente per dare riscontro alla richiesta, nel rispetto dell'informativa privacy. Nessun invio pubblicitario.
              </p>

            </form>
          </div>
        </div>

      </div>

    </div>
  );
}
