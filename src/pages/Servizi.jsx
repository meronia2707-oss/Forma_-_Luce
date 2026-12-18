import React from 'react';
import Link from '../components/Link';

export default function Servizi() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20 pb-24">
      
      {/* Intestazione */}
      <header className="border-b border-[#d9d7d2] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]/60 block mb-2">
          Opere e competenze
        </span>
        <h1 data-split className="text-3xl sm:text-5xl font-semibold text-[#141414]">
          Servizi offerti
        </h1>
        <p className="text-sm sm:text-base text-[#141414]/80 mt-3 max-w-2xl leading-relaxed">
          Due specializzazioni coordinate da un unico professionista. Nessun ritardo tra la costruzione della struttura in cartongesso e il cablaggio elettrico.
        </p>
      </header>

      {/* ─── MACRO-SEZIONE 1: CARTONGESSO ─── */}
      <section className="space-y-8">
        <div className="flex items-baseline gap-4 border-b border-[#d9d7d2] pb-4">
          <span className="text-xs font-semibold text-[#141414]/40 font-mono">01</span>
          <h2 data-split className="text-2xl sm:text-3xl font-semibold text-[#141414]">
            Opere in cartongesso
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] space-y-3">
            <h3 className="text-base font-semibold text-[#141414]">
              Controsoffitti e velette
            </h3>
            <p className="text-xs text-[#141414]/80 leading-relaxed">
              Ribassamenti orizzontali e gradonati per definire le zone della casa, alloggiare impianti di ventilazione o climatizzazione e migliorare l'isolamento acustico del soffitto.
            </p>
            <ul className="text-xs text-[#141414]/70 space-y-1.5 pt-2 border-t border-[#d9d7d2]/60">
              <li>&bull; Lastre standard, idrofughe (bagni e cucine) o antincendio</li>
              <li>&bull; Orditura metallica rinforzata antisvergolamento</li>
              <li>&bull; Rasatura complanare Q3 / Q4</li>
            </ul>
          </div>

          <div className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] space-y-3">
            <h3 className="text-base font-semibold text-[#141414]">
              Gole LED e tagli di luce
            </h3>
            <p className="text-xs text-[#141414]/80 leading-relaxed">
              Alloggiamenti perimetrali e tagli lineari incassati per la luce indiretta. I profili in alluminio vengono rasati a raso muro per eliminare qualsiasi cornice o bordo a vista.
            </p>
            <ul className="text-xs text-[#141414]/70 space-y-1.5 pt-2 border-t border-[#d9d7d2]/60">
              <li>&bull; Profili a scomparsa totale per strip LED</li>
              <li>&bull; Diffusori opali antiriflesso continuo</li>
              <li>&bull; Fessure di areazione e manutenzione invisibili</li>
            </ul>
          </div>

          <div className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] space-y-3">
            <h3 className="text-base font-semibold text-[#141414]">
              Pareti divisorie e contropareti
            </h3>
            <p className="text-xs text-[#141414]/80 leading-relaxed">
              Separazione di ambienti, cabine armadio e contropareti isolanti. Realizzazione su misura di nicchie con mensole integrate e vani a scomparsa.
            </p>
            <ul className="text-xs text-[#141414]/70 space-y-1.5 pt-2 border-t border-[#d9d7d2]/60">
              <li>&bull; Materassini interni fonoisolanti in lana minerale</li>
              <li>&bull; Porte battenti e scorrevoli filomuro</li>
              <li>&bull; Finitura pronta per tinteggiatura</li>
            </ul>
          </div>

        </div>
      </section>

      {/* ─── MACRO-SEZIONE 2: IMPIANTI ELETTRICI ─── */}
      <section className="space-y-8">
        <div className="flex items-baseline gap-4 border-b border-[#d9d7d2] pb-4">
          <span className="text-xs font-semibold text-[#141414]/40 font-mono">02</span>
          <h2 data-split className="text-2xl sm:text-3xl font-semibold text-[#141414]">
            Impianti elettrici e illuminazione
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] space-y-3">
            <h3 className="text-base font-semibold text-[#141414]">
              Impianti elettrici civili
            </h3>
            <p className="text-xs text-[#141414]/80 leading-relaxed">
              Progettazione del passaggio tubi, posa scatole, tiraggio cavi e allacciamento frutti. Adeguamento di impianti esistenti o rifacimento completo per ristrutturazioni.
            </p>
            <ul className="text-xs text-[#141414]/70 space-y-1.5 pt-2 border-t border-[#d9d7d2]/60">
              <li>&bull; Punti presa, comandi e deviatori</li>
              <li>&bull; Linee elettrodomestici dedicate e protette</li>
              <li>&bull; Predisposizioni climatizzazione e rete dati</li>
            </ul>
          </div>

          <div className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] space-y-3">
            <h3 className="text-base font-semibold text-[#141414]">
              Illuminazione architetturale
            </h3>
            <p className="text-xs text-[#141414]/80 leading-relaxed">
              Fornitura e cablaggio di strip LED professionali a 24V ad alta resa cromatica (CRI &gt; 90), binari magnetici a incasso, faretti e dimmer di regolazione.
            </p>
            <ul className="text-xs text-[#141414]/70 space-y-1.5 pt-2 border-t border-[#d9d7d2]/60">
              <li>&bull; Calcolo del bilanciamento termico degli alimentatori</li>
              <li>&bull; Temperature colore calibrate (2700K / 3000K / 4000K)</li>
              <li>&bull; Sistemi di regolazione luce e dimmer</li>
            </ul>
          </div>

          <div className="border border-[#d9d7d2] p-6 bg-[#f4f3f0] space-y-3">
            <h3 className="text-base font-semibold text-[#141414]">
              Quadri elettrici e sicurezza
            </h3>
            <p className="text-xs text-[#141414]/80 leading-relaxed">
              Riorganizzazione e sostituzione del centralino con interruttori magnetotermici differenziali dedicati per ogni linea e scaricatori di sovratensione.
            </p>
            <ul className="text-xs text-[#141414]/70 space-y-1.5 pt-2 border-t border-[#d9d7d2]/60">
              <li>&bull; Centralini incassati o a vista puliti</li>
              <li>&bull; Etichettatura chiara di ogni circuito</li>
              <li>&bull; Protezione da sbalzi e fulminazioni</li>
            </ul>
          </div>

        </div>

        {/* Nota Dichiarazione di conformità DM 37/08 (visibile condizionata) */}
        <div className="border border-[#141414]/30 p-5 bg-[#f4f3f0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-[#141414] block">
              Dichiarazione di conformità (DM 37/08)
            </span>
            <p className="text-xs text-[#141414]/80 mt-1 max-w-xl">
              [In attesa di conferma cliente - La dichiarazione di conformità per gli impianti elettrici realizzati viene rilasciata ai sensi del D.M. 37/08 al termine dei lavori e delle verifiche strumentali].
            </p>
          </div>
          <span className="text-[10px] font-mono uppercase px-2.5 py-1 border border-[#141414]/20 text-[#141414]/60 whitespace-nowrap">
            Normativa vigente
          </span>
        </div>
      </section>

      {/* Box Richiesta preventivo */}
      <div className="border border-[#141414] p-8 sm:p-12 text-center max-w-3xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-semibold text-[#141414]">
          Vuoi un computo chiaro per il tuo immobile?
        </h2>
        <p className="text-xs sm:text-sm text-[#141414]/80 mt-3 max-w-lg mx-auto leading-relaxed">
          Sopralluogo gratuito per rilevare misure e quote tecniche sul posto prima di formulare qualsiasi cifra.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/contatti" label="Contatti" className="btn btn--solid">
            Richiedi sopralluogo tecnico
          </Link>
          <a
            href="https://wa.me/393452201831?text=Buongiorno%2C%20vorrei%20informazioni%20sui%20vostri%20servizi."
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            Chiedi su WhatsApp
          </a>
        </div>
      </div>

    </div>
  );
}
