import React, { useState, useEffect } from 'react';
import Link from '../components/Link';

export default function CookiePolicy() {
  const [currentConsent, setCurrentConsent] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('forma_luce_cookie_consent');
      if (saved) {
        setCurrentConsent(JSON.parse(saved));
      }
    } catch {
      // Ignora
    }
  }, []);

  const openBanner = () => {
    window.dispatchEvent(new CustomEvent('app:open-cookie-banner'));
  };

  const resetConsent = () => {
    try {
      localStorage.removeItem('forma_luce_cookie_consent');
      setCurrentConsent(null);
    } catch {
      // Ignora
    }
    openBanner();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12 pb-24">
      
      {/* Intestazione */}
      <header className="border-b border-[#d9d7d2] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]/60 block mb-2">
          Note legali &bull; Strumenti di tracciamento
        </span>
        <h1 data-split className="font-serif italic text-3xl sm:text-5xl font-normal text-[#141414]">
          Cookie Policy
        </h1>
        <p className="text-xs sm:text-sm text-[#141414]/80 mt-3 leading-relaxed">
          Informativa estesa sull'uso dei cookie e delle tecnologie di archiviazione locale ai sensi delle Linee Guida del Garante per la protezione dei dati personali del 10 giugno 2021 e dell'art. 13 del Regolamento UE 2016/679 (GDPR).
        </p>
      </header>

      <div className="space-y-8 text-xs sm:text-sm text-[#141414]/85 leading-relaxed">
        
        {/* Sezione Stato Attuale e Reset Rapido */}
        <div className="p-5 border border-[#141414] bg-[#fdfdfb] rounded-[2px] space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#141414]">
              Stato del tuo consenso
            </h2>
            <span className="text-[11px] font-mono text-[#141414]/60">
              {currentConsent ? `Registrato il: ${new Date(currentConsent.timestamp).toLocaleDateString('it-IT')}` : 'Nessun consenso registrato'}
            </span>
          </div>
          <p className="text-xs text-[#141414]/75">
            {currentConsent ? (
              <>
                Hai impostato le tue preferenze su: <strong>Cookie tecnici (Attivi)</strong>,{' '}
                <strong>Statistici opzionali ({currentConsent.analytics ? 'Attivi' : 'Disattivati'})</strong>,{' '}
                <strong>Profilazione (Assenti)</strong>.
              </>
            ) : (
              'Non hai ancora espresso o salvato una preferenza personalizzata.'
            )}
          </p>
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={openBanner}
              className="btn text-xs uppercase tracking-wider py-2 px-4 border border-[#141414] hover:bg-[#141414]/5 cursor-pointer"
            >
              Modifica preferenze
            </button>
            <button
              type="button"
              onClick={resetConsent}
              className="text-xs underline text-[#141414]/70 hover:text-[#141414] cursor-pointer"
            >
              Azzera preferenze
            </button>
          </div>
        </div>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            1. Cosa sono i cookie e le memorie di sessione
          </h2>
          <p>
            I cookie sono piccoli file di testo che i siti web visitati inviano al dispositivo dell'utente (computer, tablet o smartphone), dove vengono memorizzati per poi essere ritrasmessi agli stessi siti alla visita successiva. Tecnologie simili includono l'archiviazione locale del browser (<code>localStorage</code> e <code>sessionStorage</code>).
          </p>
          <p>
            I cookie possono essere distinti in base alla durata (di sessione o persistenti) e in base alla provenienza (di prima parte, gestiti direttamente dal titolare del sito, o di terze parti, installati da domini esterni).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            2. Tipologie di cookie utilizzate da Forma &amp; Luce
          </h2>
          <p>
            Il nostro sito web è sviluppato con una rigorosa politica di minimizzazione e tutela della privacy:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs text-[#141414]/80">
            <li>
              <strong>Cookie tecnici e di sessione (strettamente necessari)</strong>: Servono esclusivamente per consentire il corretto funzionamento delle pagine, garantire la navigazione fluida, caricare le risorse grafiche locali ed evitare di riproporre l'animazione di precarico più volte durante la stessa navigazione. Per l'installazione di questi cookie non è richiesto il preventivo consenso dell'utente (art. 122 del Codice Privacy).
            </li>
            <li>
              <strong>Cookie analitici e prestazionali</strong>: Non utilizziamo strumenti di analisi invasivi di terze parti con tracciamento incrociato o condivisione dei dati con inserzionisti. L'eventuale misurazione delle visite avviene in forma aggregata e anonima solo previo consenso.
            </li>
            <li>
              <strong>Cookie di profilazione e marketing</strong>: <u>TOTALMENTE ASSENTI</u>. Il sito Forma &amp; Luce non adotta pixel di Meta (Facebook/Instagram), Google Ads, script di retargeting né qualsiasi altro strumento finalizzato a profilare le preferenze di navigazione dell'utente per finalità pubblicitarie.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            3. Tabella riassuntiva degli strumenti utilizzati
          </h2>
          <div className="overflow-x-auto border border-[#d9d7d2]">
            <table className="w-full text-left text-xs text-[#141414]/85">
              <thead className="bg-[#fdfdfb] border-b border-[#d9d7d2] font-semibold text-[#141414]">
                <tr>
                  <th className="p-3">Nome / Chiave</th>
                  <th className="p-3">Tipologia</th>
                  <th className="p-3">Fornitore</th>
                  <th className="p-3">Durata</th>
                  <th className="p-3">Finalità</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d9d7d2]/60 font-sans">
                <tr>
                  <td className="p-3 font-mono text-[11px]">pre-seen / pt-next</td>
                  <td className="p-3">Tecnico (sessionStorage)</td>
                  <td className="p-3">Prima parte</td>
                  <td className="p-3">Fine sessione browser</td>
                  <td className="p-3">Evita di ripetere l'intro animata e gestisce la transizione tra le rotte.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[11px]">forma_luce_cookie_consent</td>
                  <td className="p-3">Tecnico (localStorage)</td>
                  <td className="p-3">Prima parte</td>
                  <td className="p-3">12 mesi (o fino a revoca)</td>
                  <td className="p-3">Memorizza la scelta di accettazione o rifiuto dei cookie espressa dall'utente.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            4. Come gestire e disabilitare i cookie tramite browser
          </h2>
          <p>
            Oltre a poter modificare le preferenze in qualsiasi momento tramite il nostro pulsante in alto o nel piè di pagina, l'utente può configurare il proprio browser per rifiutare o cancellare i cookie:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#141414]/80">
            <li><strong>Google Chrome</strong>: Impostazioni &gt; Privacy e sicurezza &gt; Cookie e altri dati dei siti.</li>
            <li><strong>Mozilla Firefox</strong>: Opzioni &gt; Privacy e sicurezza &gt; Cookie e dati dei siti web.</li>
            <li><strong>Apple Safari</strong>: Preferenze &gt; Privacy &gt; Blocca tutti i cookie.</li>
            <li><strong>Microsoft Edge</strong>: Impostazioni &gt; Cookie e autorizzazioni sito &gt; Gestisci ed elimina cookie.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            5. Titolare del trattamento e contatti
          </h2>
          <p>
            Il titolare del trattamento è la ditta individuale <strong>Forma &amp; Luce di Antonio Serratore</strong>, con sede operativa a Lesmo (MB). Per qualsiasi richiesta o per l'esercizio dei diritti di accesso, rettifica o cancellazione, è possibile contattarci all'indirizzo email <a href="mailto:[EMAIL]" className="underline font-medium">[EMAIL]</a> oppure al recapito telefonico <a href="tel:3452201831" className="underline font-medium">345 220 1831</a>.
          </p>
        </section>

        <div className="pt-8 border-t border-[#d9d7d2] text-xs text-[#141414]/60">
          Ultimo aggiornamento: Dicembre 2026.
        </div>

      </div>

      <div className="pt-4 flex items-center gap-4">
        <Link to="/" label="Home" className="btn text-xs">
          &larr; Torna alla Home
        </Link>
        <Link to="/privacy" label="Privacy" className="text-xs underline text-[#141414]/70 hover:text-[#141414]">
          Leggi l'Informativa Privacy
        </Link>
      </div>

    </div>
  );
}
