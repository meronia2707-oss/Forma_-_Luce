import React from 'react';
import Link from '../components/Link';

export default function Servizi() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-24 pb-28">
      
      {/* Intestazione */}
      <header className="border-b border-[#d9d7d2] pb-10">
        <p className="text-xs text-[#141414]/60 font-normal tracking-wide mb-2">
          Opere &bull; Competenze integrate
        </p>
        <h1 data-split className="font-serif italic text-3xl sm:text-5xl lg:text-6xl font-normal text-[#141414]">
          Servizi <span className="amp">&amp;</span> opere su misura.
        </h1>
        <p className="text-sm sm:text-base text-[#141414]/75 mt-3.5 max-w-2xl leading-relaxed font-sans">
          Due specializzazioni coordinate da un unico artigiano. Zero ritardi o disallineamenti tra l'orditura del cartongesso e il passaggio dell'impianto elettrico.
        </p>
      </header>

      {/* ─── MACRO-SEZIONE 1: CARTONGESSO ─── */}
      <section className="space-y-10">
        <div className="flex items-baseline gap-4 border-b border-[#d9d7d2] pb-4">
          <span className="text-xs font-mono font-semibold text-[#141414]/40">01</span>
          <h2 data-split className="font-serif italic text-2xl sm:text-4xl font-normal text-[#141414]">
            Opere sartoriali in cartongesso.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="border border-[#d9d7d2] p-7 bg-[#f4f3f0] interactive-card space-y-3.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/50 block">Specialità 01</span>
            <h3 className="font-serif text-xl font-medium text-[#141414]">
              Controsoffitti e velette d'arredo
            </h3>
            <p className="text-xs text-[#141414]/80 leading-relaxed font-sans">
              Ribassamenti orizzontali e gradonati per definire le zone della casa, alloggiare impianti di ventilazione o climatizzazione e isolare acusticamente il solaio.
            </p>
            <ul className="text-xs text-[#141414]/70 space-y-1.5 pt-3 border-t border-[#d9d7d2]/70 font-sans">
              <li>&bull; Lastre standard, idrofughe (bagni e cucine) o antincendio</li>
              <li>&bull; Orditura metallica rinforzata antisvergolamento</li>
              <li>&bull; Rasatura complanare Q3 / Q4 pronta per tinteggiatura</li>
            </ul>
          </div>

          <div className="border border-[#d9d7d2] p-7 bg-[#f4f3f0] interactive-card space-y-3.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/50 block">Specialità 02</span>
            <h3 className="font-serif text-xl font-medium text-[#141414]">
              Gole LED e tagli di luce radente
            </h3>
            <p className="text-xs text-[#141414]/80 leading-relaxed font-sans">
              Alloggiamenti perimetrali e tagli lineari incassati per la luce indiretta. I profili in alluminio vengono rasati a raso muro per eliminare qualsiasi cornice o bordo a vista.
            </p>
            <ul className="text-xs text-[#141414]/70 space-y-1.5 pt-3 border-t border-[#d9d7d2]/70 font-sans">
              <li>&bull; Profili a scomparsa totale per strip LED ad alta resa</li>
              <li>&bull; Diffusori opali continui antiriflesso e anti-puntinatura</li>
              <li>&bull; Fessure di areazione e manutenzione invisibili</li>
            </ul>
          </div>

          <div className="border border-[#d9d7d2] p-7 bg-[#f4f3f0] interactive-card space-y-3.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/50 block">Specialità 03</span>
            <h3 className="font-serif text-xl font-medium text-[#141414]">
              Pareti divisorie e contropareti isolanti
            </h3>
            <p className="text-xs text-[#141414]/80 leading-relaxed font-sans">
              Separazione di ambienti, cabine armadio e contropareti perimetrali. Realizzazione su misura di nicchie con mensole integrate e vani a scomparsa.
            </p>
            <ul className="text-xs text-[#141414]/70 space-y-1.5 pt-3 border-t border-[#d9d7d2]/70 font-sans">
              <li>&bull; Materassini interni fonoisolanti in lana minerale</li>
              <li>&bull; Porte battenti e scorrevoli filomuro senza cornici</li>
              <li>&bull; Strutture idonee al sostegno di carichi pesanti e TV</li>
            </ul>
          </div>

        </div>
      </section>

      {/* ─── MACRO-SEZIONE 2: IMPIANTI ELETTRICI ─── */}
      <section className="space-y-10">
        <div className="flex items-baseline gap-4 border-b border-[#d9d7d2] pb-4">
          <span className="text-xs font-mono font-semibold text-[#141414]/40">02</span>
          <h2 data-split className="font-serif italic text-2xl sm:text-4xl font-normal text-[#141414]">
            Impianti elettrici <span className="amp">&amp;</span> architettura della luce.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="border border-[#d9d7d2] p-7 bg-[#f4f3f0] interactive-card space-y-3.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/50 block">Elettrico 01</span>
            <h3 className="font-serif text-xl font-medium text-[#141414]">
              Impianti elettrici civili a norma
            </h3>
            <p className="text-xs text-[#141414]/80 leading-relaxed font-sans">
              Passaggio tubazioni, posa scatole, tiraggio conduttori e allacciamento frutti. Adeguamento di impianti esistenti o rifacimento completo per ristrutturazioni rapide.
            </p>
            <ul className="text-xs text-[#141414]/70 space-y-1.5 pt-3 border-t border-[#d9d7d2]/70 font-sans">
              <li>&bull; Punti presa, comandi e deviatori di pregio</li>
              <li>&bull; Linee elettrodomestici dedicate e protette</li>
              <li>&bull; Predisposizioni climatizzazione, domotica e rete dati</li>
            </ul>
          </div>

          <div className="border border-[#d9d7d2] p-7 bg-[#f4f3f0] interactive-card space-y-3.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/50 block">Elettrico 02</span>
            <h3 className="font-serif text-xl font-medium text-[#141414]">
              Illuminazione architetturale LED
            </h3>
            <p className="text-xs text-[#141414]/80 leading-relaxed font-sans">
              Fornitura e cablaggio di strip LED professionali a 24V ad alta resa cromatica (CRI &gt; 90), binari magnetici a incasso, faretti e dimmer di regolazione.
            </p>
            <ul className="text-xs text-[#141414]/70 space-y-1.5 pt-3 border-t border-[#d9d7d2]/70 font-sans">
              <li>&bull; Calcolo del bilanciamento termico degli alimentatori</li>
              <li>&bull; Temperature colore calibrate (2700K / 3000K / 4000K)</li>
              <li>&bull; Dimmerazione da pulsante, touch o comandi smart</li>
            </ul>
          </div>

          <div className="border border-[#d9d7d2] p-7 bg-[#f4f3f0] interactive-card space-y-3.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/50 block">Elettrico 03</span>
            <h3 className="font-serif text-xl font-medium text-[#141414]">
              Quadri elettrici e sezionamento
            </h3>
            <p className="text-xs text-[#141414]/80 leading-relaxed font-sans">
              Riorganizzazione e sostituzione del centralino con interruttori magnetotermici differenziali dedicati per ogni zona e scaricatori di sovratensione.
            </p>
            <ul className="text-xs text-[#141414]/70 space-y-1.5 pt-3 border-t border-[#d9d7d2]/70 font-sans">
              <li>&bull; Centralini incassati filomuro o a vista ordinati</li>
              <li>&bull; Etichettatura chiara e immediata di ogni circuito</li>
              <li>&bull; Protezione certificata contro sbalzi di tensione</li>
            </ul>
          </div>

        </div>

        {/* Riquadro normativo DM 37/08 */}
        <div className="border border-[#141414]/30 p-6 bg-[#f4f3f0] interactive-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#141414] block font-sans">
              Dichiarazione di conformità (DM 37/08)
            </span>
            <p className="text-xs text-[#141414]/80 mt-1 max-w-xl leading-relaxed font-sans">
              [In attesa di conferma cliente - La dichiarazione di conformità per gli impianti elettrici realizzati viene rilasciata ai sensi del D.M. 37/08 al termine dei lavori e delle verifiche strumentali].
            </p>
          </div>
          <span className="text-[11px] font-mono uppercase px-3 py-1.5 border border-[#141414]/25 text-[#141414]/70 whitespace-nowrap">
            Normativa D.M. 37/08
          </span>
        </div>
      </section>

      {/* Box Richiesta preventivo */}
      <div className="border border-[#141414] p-10 sm:p-14 text-center max-w-3xl mx-auto interactive-card">
        <p className="text-xs text-[#141414]/60 font-normal tracking-wide mb-1">
          Sopralluogo sul posto
        </p>
        <h2 className="font-serif italic text-2xl sm:text-3xl font-normal text-[#141414]">
          Vuoi un computo chiaro per il tuo immobile?
        </h2>
        <p className="text-xs sm:text-sm text-[#141414]/75 mt-3 max-w-lg mx-auto leading-relaxed font-sans">
          Sopralluogo gratuito per rilevare quote e predisposizioni tecniche prima di formulare qualsiasi cifra.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/contatti" label="Contatti" className="btn btn--solid uppercase tracking-wider text-xs px-8 py-3.5">
            Richiedi sopralluogo tecnico
          </Link>
          <a
            href="https://wa.me/393452201831?text=Buongiorno%2C%20vorrei%20informazioni%20sui%20vostri%20servizi."
            target="_blank"
            rel="noreferrer"
            className="btn uppercase tracking-wider text-xs px-8 py-3.5 hover-underline-reveal"
          >
            Chiedi su WhatsApp
          </a>
        </div>
      </div>

    </div>
  );
}
