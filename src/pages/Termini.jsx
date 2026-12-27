import React from 'react';
import Link from '../components/Link';

export default function Termini() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12 pb-24">
      
      {/* Intestazione */}
      <header className="border-b border-[#d9d7d2] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]/60 block mb-2">
          Note legali &bull; Condizioni d'uso
        </span>
        <h1 data-split className="font-serif italic text-3xl sm:text-5xl font-normal text-[#141414]">
          Termini e Condizioni
        </h1>
        <p className="text-xs sm:text-sm text-[#141414]/80 mt-3 leading-relaxed">
          Condizioni generali di navigazione e fruizione dei servizi informativi del sito web Forma &amp; Luce.
        </p>
      </header>

      <div className="space-y-8 text-xs sm:text-sm text-[#141414]/85 leading-relaxed font-sans">
        
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            1. Dati identificativi del Titolare
          </h2>
          <p>
            Il presente sito web è gestito dalla ditta individuale <strong>Forma &amp; Luce di Antonio Serratore</strong>, con sede operativa a Lesmo (MB), P.IVA [P.IVA]. 
          </p>
          <p>
            Per qualsiasi comunicazione o informazione di carattere legale o contrattuale è possibile contattare il titolare al recapito telefonico <a href="tel:3452201831" className="underline font-medium">345 220 1831</a> o via email all'indirizzo <a href="mailto:[EMAIL]" className="underline font-medium">[EMAIL]</a>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            2. Oggetto del sito web e finalità
          </h2>
          <p>
            Il sito web Forma &amp; Luce ha finalità descrittive e divulgative in merito alle attività artigianali di realizzazione di controsoffitti e pareti in cartongesso d'arredo, velette luminose, gole LED a scomparsa, isolamento termoacustico e impianti elettrici civili certificati.
          </p>
          <p>
            Attraverso le pagine del sito l'utente può consultare fotografie di opere reali realizzate, richiedere informazioni e inoltrare una richiesta guidata di preventivo o di sopralluogo tecnico sul posto.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            3. Tutela della proprietà intellettuale, marchi e copyright
          </h2>
          <p>
            Tutti i contenuti presenti su questo sito — inclusi a titolo esemplificativo ma non esaustivo: testi, marchi, elementi grafici, icone, codice sorgente, rendering 3D interattivi e, in particolare, <strong>le fotografie dei cantieri e delle opere edili e illuminotecniche realizzate</strong> — costituiscono proprietà intellettuale esclusiva di Forma &amp; Luce di Antonio Serratore o sono impiegati su espressa autorizzazione.
          </p>
          <div className="p-4 bg-[#fdfdfb] border-l-2 border-[#141414] text-xs text-[#141414]/80 space-y-1.5">
            <p className="font-semibold text-[#141414]">
              Divieto di riproduzione per soggetti terzi e competitor:
            </p>
            <p>
              È fatto espresso divieto a terzi, inclusi concorrenti, imprese edili o professionisti del settore, di scaricare, copiare, pubblicare, distribuire o riutilizzare le fotografie dei nostri lavori e i testi descrittivi per promuovere attività commerciali proprie senza previa autorizzazione scritta del titolare. Qualsiasi violazione sarà perseguita a norma di legge (Legge 22 aprile 1941 n. 633 sul diritto d'autore e art. 2598 c.c. sulla concorrenza sleale).
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            4. Richieste di preventivo e computo preliminare
          </h2>
          <p>
            I dati e le indicazioni fornite dall'utente mediante il modulo online <code>/preventivo</code> o tramite contatto WhatsApp consentono la formulazione di una prima stima indicativa e orientativa dell'opera.
          </p>
          <p>
            Tali conteggi preliminari <strong>non costituiscono proposta contrattuale vincolante</strong>. L'impegno contrattuale per l'esecuzione dei lavori e la quantificazione definitiva dell'importo si perfezionano esclusivamente a seguito di <strong>sopralluogo tecnico gratuito</strong> presso l'immobile, verifica dello stato di fatto delle strutture e sottoscrizione formale del preventivo d'appalto concordato tra le parti.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            5. Certificazioni e conformità normativa delle opere
          </h2>
          <p>
            Tutte le opere di installazione e adeguamento degli impianti elettrici civili vengono eseguite secondo la regola dell'arte e in piena conformità con le vigenti disposizioni di sicurezza (tra cui il D.M. 37/08 e le norme CEI di riferimento). Al termine dei lavori soggetti a normativa viene rilasciata apposita Dichiarazione di Conformità (Di.Co.).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            6. Limitazione di responsabilità
          </h2>
          <p>
            Forma &amp; Luce adotta ogni ragionevole cura affinché le informazioni pubblicate sul sito siano accurate e aggiornate. Tuttavia, declina ogni responsabilità per eventuali malfunzionamenti della rete internet, temporanee interruzioni di disponibilità del sito o errori di battitura non imputabili a dolo o colpa grave.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            7. Legge applicabile e Foro competente
          </h2>
          <p>
            Le presenti Condizioni d'uso sono disciplinate e interpretate secondo la legge italiana. Per qualsiasi controversia che dovesse insorgere in merito all'interpretazione, validità o esecuzione delle presenti condizioni generali, sarà competente in via esclusiva il Foro di Monza, fatti salvi i diritti inderogabili previsti dalla normativa a tutela del consumatore (D.Lgs. 206/2005 - Codice del Consumo).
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
          Consulta l'Informativa Privacy
        </Link>
      </div>

    </div>
  );
}
