import React from 'react';
import Link from '../components/Link';

export default function Privacy() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12 pb-24">
      
      {/* Intestazione */}
      <header className="border-b border-[#d9d7d2] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]/60 block mb-2">
          Note legali &bull; Trattamento dati
        </span>
        <h1 data-split className="font-serif italic text-3xl sm:text-5xl font-normal text-[#141414]">
          Informativa sulla privacy
        </h1>
        <p className="text-xs sm:text-sm text-[#141414]/80 mt-3 leading-relaxed">
          Informativa resa ai sensi dell'art. 13 del Regolamento UE 2016/679 (GDPR) per gli utenti che consultano il sito web Forma &amp; Luce.
        </p>
      </header>

      <div className="space-y-8 text-xs sm:text-sm text-[#141414]/85 leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            1. Titolare del trattamento
          </h2>
          <p>
            Il titolare del trattamento dei dati è la ditta individuale <strong>Forma &amp; Luce di Antonio Serratore</strong>, con sede operativa a Lesmo (MB), P.IVA [P.IVA].
          </p>
          <p>
            Per qualsiasi chiarimento in merito al trattamento dei dati personali o per l'esercizio dei diritti previsti dal Regolamento, è possibile scrivere all'indirizzo email: <a href="mailto:[EMAIL]" className="underline font-medium text-[#141414]">[EMAIL]</a> oppure contattare il numero <a href="tel:3452201831" className="underline font-medium text-[#141414]">345 220 1831</a>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            2. Tipologia di dati trattati e finalità
          </h2>
          <p>
            I dati personali raccolti attraverso questo sito web sono limitati a quelli forniti volontariamente dall'utente in fase di contatto (ad esempio: nome, numero di telefono, comune dell'immobile, indirizzo email ed eventuali dettagli relativi ai lavori richiesti).
          </p>
          <p>
            I dati vengono trattati unicamente per le seguenti finalità:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#141414]/80">
            <li>Rispondere alle richieste di preventivo, informazione tecnica o sopralluogo inviate spontaneamente dall'utente.</li>
            <li>Gestire le comunicazioni operative necessarie all'eventuale esecuzione delle opere concordate.</li>
            <li>Adempiere agli obblighi di legge di natura fiscale e contabile.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            3. Modulo preventivo e trasmissione tramite Web3Forms
          </h2>
          <p>
            Attraverso il modulo guidato di richiesta preventivo (pagina <code>/preventivo</code>) vengono raccolti i seguenti dati forniti volontariamente dall'utente:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#141414]/80">
            <li><strong>Dati di contatto</strong>: nome e cognome, indirizzo email, recapito telefonico.</li>
            <li><strong>Dati dell'immobile e dell'opera</strong>: comune dell'intervento, tipologia immobile, stato dei locali, dettagli tecnici (cartongesso, velette, impianti elettrici, metrature indicative e tempistiche desiderate).</li>
          </ul>
          <p>
            <strong>Scopo del trattamento</strong>: i dati sono utilizzati esclusivamente per formulare il computo preliminare, verificare la fattibilità tecnica e ricontattare l'interessato per fissare il sopralluogo gratuito.
          </p>
          <p>
            <strong>Servizio Web3Forms</strong>: la trasmissione del messaggio avviene tramite il servizio di inoltro API <strong>Web3Forms</strong> in modalità cifrata (HTTPS) direttamente verso la casella di posta dell'artigiano (<code>[EMAIL]</code>). Web3Forms opera unicamente quale tramite tecnico per la consegna dell'email e non cede i dati a terzi né li impiega per scopi pubblicitari.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            4. Cookie e strumenti di tracciamento
          </h2>
          <p>
            Questo sito web è progettato secondo principi di riservatezza, trasparenza e minimizzazione dei dati:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#141414]/80">
            <li><strong>Zero cookie di profilazione o tracciamento pubblicitario</strong>: non utilizziamo pixel di terze parti (come Meta Pixel, Google Ads o simili) né cediamo dati ad intermediari.</li>
            <li><strong>Nessun cookie analitico invasivo</strong>: i font sono ospitati localmente sul server senza chiamate a server esterni di profilazione.</li>
            <li><strong>Archiviazione tecnica e consenso</strong>: viene utilizzato unicamente lo storage di sessione del browser (<code>sessionStorage</code>) per gestire le transizioni fluide e il <code>localStorage</code> per salvare la scelta espressa nel banner cookie.</li>
          </ul>
          <p className="text-xs pt-1">
            Per l'elenco completo, la tabella riassuntiva e la gestione in tempo reale delle tue scelte, consulta la nostra <Link to="/cookie" label="Cookie Policy" className="underline font-medium text-[#141414]">Cookie Policy dedicata</Link>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            5. Base giuridica e conservazione dei dati
          </h2>
          <p>
            La base giuridica del trattamento è costituita dall'esecuzione di misure precontrattuali o contrattuali adottate su richiesta dell'interessato (art. 6, par. 1, lett. b GDPR).
          </p>
          <p>
            I dati personali raccolti per le richieste di preventivo vengono conservati esclusivamente per il tempo strettamente necessario a gestire la richiesta o, in caso di esecuzione dell'intervento, per i tempi imposti dalla normativa civilistica e fiscale vigente.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#141414]">
            6. Diritti dell'interessato
          </h2>
          <p>
            In ogni momento l'utente può esercitare i propri diritti ai sensi degli artt. 15 e seguenti del GDPR, tra cui il diritto di accedere ai propri dati, richiederne la rettifica, la cancellazione o la limitazione del trattamento, inviando una comunicazione scritta a <a href="mailto:[EMAIL]" className="underline font-medium text-[#141414]">[EMAIL]</a>.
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
        <Link to="/cookie" label="Cookie Policy" className="text-xs underline text-[#141414]/70 hover:text-[#141414]">
          Cookie Policy
        </Link>
        <Link to="/termini" label="Termini e Condizioni" className="text-xs underline text-[#141414]/70 hover:text-[#141414]">
          Termini e Condizioni
        </Link>
      </div>

    </div>
  );
}
