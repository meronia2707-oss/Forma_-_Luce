import React from 'react';
import Link from './Link';

export default function Footer() {
  return (
    <footer className="border-t border-[#d9d7d2] bg-[#f4f3f0] pt-14 sm:pt-16 pb-28 md:pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Col 1: Brand & Dati attività */}
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center">
            <span className="font-serif text-2xl font-normal tracking-[-0.01em] text-[#141414] leading-none">
              Forma &amp; Luce
            </span>
          </div>
          <p className="text-xs text-[#141414]/80 leading-relaxed max-w-sm">
            Cartongesso d'arredo, velette, gole luminose e impianti elettrici civili certificati.
            Unico interlocutore per la struttura e l'illuminazione.
          </p>
          <div className="text-xs text-[#141414]/70 pt-2 space-y-1">
            <p>Ditta individuale di Antonio Serratore</p>
            <p>P.IVA: [P.IVA]</p>
            <p>Sede operativa: Lesmo (MB) / Zona: Monza, Brianza e Milano</p>
          </div>
        </div>

        {/* Col 2: Pagine */}
        <div className="md:col-span-3 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]/90 block mb-3">
            Navigazione
          </span>
          <ul className="space-y-2 text-xs">
            <li><Link to="/" label="Home" className="text-[#141414]/80 hover:text-[#141414]">Home</Link></li>
            <li><Link to="/servizi" label="Servizi" className="text-[#141414]/80 hover:text-[#141414]">Servizi e opere</Link></li>
            <li><Link to="/preventivo" label="Preventivo" className="text-[#141414]/80 hover:text-[#141414]">Richiedi preventivo</Link></li>
            <li><Link to="/contatti" label="Contatti" className="text-[#141414]/80 hover:text-[#141414]">Contatti diretti</Link></li>
            <li><Link to="/privacy" label="Privacy" className="text-[#141414]/80 hover:text-[#141414]">Informativa privacy</Link></li>
            <li><Link to="/cookie" label="Cookie Policy" className="text-[#141414]/80 hover:text-[#141414]">Cookie policy</Link></li>
            <li><Link to="/termini" label="Termini e Condizioni" className="text-[#141414]/80 hover:text-[#141414]">Termini e condizioni</Link></li>
          </ul>
        </div>

        {/* Col 3: Contatti diretti */}
        <div className="md:col-span-4 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]/90 block mb-3">
            Contatti
          </span>
          <div className="text-xs space-y-2 text-[#141414]/80">
            <p>
              Telefono:{' '}
              <a href="tel:3452201831" className="font-medium text-[#141414] hover:underline">
                345 220 1831
              </a>
            </p>
            <p>
              WhatsApp:{' '}
              <a
                href="https://wa.me/393452201831?text=Buongiorno%2C%20vorrei%20informazioni%20per%20un%20lavoro%20di%20cartongesso%20e%20luce."
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#141414] hover:underline"
              >
                Invia messaggio
              </a>
            </p>
            <p>
              Email:{' '}
              <a href="mailto:[EMAIL]" className="font-medium text-[#141414] hover:underline">
                [EMAIL]
              </a>
            </p>
            <p className="text-[11px] text-[#141414]/60 pt-2">
              Orari: Lunedì – Sabato 08:00 – 18:30
            </p>
          </div>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-[#d9d7d2]/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#141414]/60 gap-3">
        <p>© {new Date().getFullYear()} Forma &amp; Luce. Tutti i diritti riservati.</p>
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center sm:justify-end">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('app:open-cookie-banner'))}
            className="hover:text-[#141414] transition-colors underline decoration-[#d9d7d2] hover:decoration-[#141414] cursor-pointer"
          >
            Gestione cookie
          </button>
          <span>&bull;</span>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('app:replay-intro'))}
            className="hover:text-[#141414] transition-colors underline decoration-[#d9d7d2] hover:decoration-[#141414] cursor-pointer"
          >
            Rivedi l’intro animata
          </button>
          <span>&bull;</span>
          <p>Sito web moderno e leggero, senza tracciamento di terze parti.</p>
        </div>
      </div>
    </footer>
  );
}
