import React, { useState, useEffect } from 'react';
import Link from './Link';

const STORAGE_KEY = 'forma_luce_cookie_consent';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    // Controlla se l'utente ha già salvato il consenso
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        // Piccolo ritardo per consentire il caricamento iniziale e l'animazione
        const timer = setTimeout(() => setIsVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // Fallback in caso di blocco storage
      setIsVisible(true);
    }
  }, []);

  // Ascolta l'evento per riaprire il banner dal footer o dalla Cookie Policy
  useEffect(() => {
    const handleOpen = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          setAnalyticsEnabled(!!parsed.analytics);
        }
      } catch {
        // Ignora errori di parsing
      }
      setIsVisible(true);
      setShowDetails(true);
    };

    window.addEventListener('app:open-cookie-banner', handleOpen);
    return () => window.removeEventListener('app:open-cookie-banner', handleOpen);
  }, []);

  const saveConsent = (preferences) => {
    const consent = {
      technical: true,
      analytics: !!preferences.analytics,
      marketing: false,
      timestamp: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    } catch {
      // Ignora errori di storage
    }

    setIsVisible(false);
    setShowDetails(false);
  };

  const handleAcceptAll = () => {
    saveConsent({ analytics: true });
  };

  const handleRejectAll = () => {
    saveConsent({ analytics: false });
  };

  const handleSaveCustom = () => {
    saveConsent({ analytics: analyticsEnabled });
  };

  if (!isVisible) return null;

  return (
    <div
      role="region"
      aria-label="Informativa e gestione consenso cookie"
      className="fixed bottom-[64px] md:bottom-0 inset-x-0 z-50 p-2.5 sm:p-5 bg-gradient-to-t from-black/20 to-transparent pointer-events-none transition-all duration-300"
    >
      <div className="max-w-4xl mx-auto bg-[#f4f3f0] border border-[#141414] shadow-2xl p-5 sm:p-7 pointer-events-auto rounded-[2px] text-[#141414] space-y-4">
        
        {/* Titolo e Testo Introduttivo */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/60">
              Trasparenza &bull; Normativa Privacy &amp; Cookie
            </span>
            <button
              type="button"
              onClick={handleRejectAll}
              aria-label="Chiudi e rifiuta cookie non essenziali"
              className="text-xs font-mono text-[#141414]/60 hover:text-[#141414] p-1"
            >
              &#x2715;
            </button>
          </div>
          <h2 className="font-serif italic text-lg sm:text-xl font-normal text-[#141414]">
            Rispettiamo la tua riservatezza.
          </h2>
          <p className="text-xs text-[#141414]/80 leading-relaxed font-sans">
            Utilizziamo unicamente <strong>cookie tecnici essenziali</strong> e memoria di sessione per il corretto funzionamento dell'interfaccia e per ricordarci le tue preferenze. Non utilizziamo pixel di tracciamento o cookie di profilazione pubblicitaria. Puoi scegliere se accettare o proseguire con i soli elementi necessari.
          </p>
        </div>

        {/* Pannello di Dettaglio / Personalizzazione */}
        {showDetails && (
          <div className="p-4 bg-[#fdfdfb] border border-[#d9d7d2] rounded-[2px] space-y-3 text-xs font-sans">
            <p className="font-semibold text-[11px] uppercase tracking-wider text-[#141414]">
              Preferenze di archiviazione:
            </p>
            
            <div className="space-y-2.5">
              <label className="flex items-start gap-3 cursor-not-allowed">
                <input
                  type="checkbox"
                  checked
                  disabled
                  className="mt-0.5 h-4 w-4 rounded border-[#d9d7d2] text-[#141414] opacity-80"
                />
                <div className="space-y-0.5">
                  <span className="font-medium text-[#141414]">Cookie Tecnici &amp; Sessione (Obbligatori)</span>
                  <p className="text-[11px] text-[#141414]/65">
                    Indispensabili per il rendering dell'animazione, la navigazione interna tra le pagine e la memorizzazione di questo consenso. Non possono essere disattivati.
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[#d9d7d2] text-[#141414] focus:ring-[#141414]"
                />
                <div className="space-y-0.5">
                  <span className="font-medium text-[#141414]">Dati Statistici e Prestazionali Anonimi (Opzionali)</span>
                  <p className="text-[11px] text-[#141414]/65">
                    Consentono di comprendere l'utilizzo aggregato delle pagine senza identificare l'utente né condividere dati con inserzionisti esterni.
                  </p>
                </div>
              </label>

              <div className="flex items-start gap-3 opacity-60">
                <input
                  type="checkbox"
                  disabled
                  className="mt-0.5 h-4 w-4 rounded border-[#d9d7d2]"
                />
                <div className="space-y-0.5">
                  <span className="font-medium text-[#141414]">Cookie di Profilazione e Marketing (Assenti)</span>
                  <p className="text-[11px] text-[#141414]/65">
                    Questo sito non ospita annunci né cede informazioni a terze parti per finalità promozionali.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-[#141414]/70">
              Per maggiori dettagli, consulta la nostra{' '}
              <Link to="/cookie" label="Cookie Policy" className="underline font-medium hover:text-[#141414]">
                Cookie Policy estesa
              </Link>{' '}
              e l'<Link to="/privacy" label="Privacy Policy" className="underline font-medium hover:text-[#141414]">Informativa Privacy</Link>.
            </div>
          </div>
        )}

        {/* Pulsanti Azione */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-[#d9d7d2]/70 text-xs font-sans">
          
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowDetails(!showDetails)}
              className="text-[11px] text-[#141414]/80 hover:text-[#141414] underline text-left"
            >
              {showDetails ? 'Nascondi opzioni' : 'Personalizza preferenze'}
            </button>
            <span className="text-[#141414]/30">&bull;</span>
            <Link to="/cookie" label="Cookie Policy" className="text-[11px] text-[#141414]/80 hover:text-[#141414] underline">
              Cookie Policy
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
            {showDetails ? (
              <button
                type="button"
                onClick={handleSaveCustom}
                className="btn btn--solid text-xs uppercase tracking-wider py-2.5 px-4 text-center cursor-pointer"
              >
                Salva preferenze
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRejectAll}
                className="btn text-xs uppercase tracking-wider py-2.5 px-4 text-center border border-[#141414] hover:bg-[#141414]/5 cursor-pointer"
              >
                Rifiuta / Solo necessari
              </button>
            )}

            <button
              type="button"
              onClick={handleAcceptAll}
              className="btn btn--solid text-xs uppercase tracking-wider py-2.5 px-5 text-center cursor-pointer"
            >
              Accetta tutti
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
