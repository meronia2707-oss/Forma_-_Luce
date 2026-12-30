import React from 'react';
import Link from '../components/Link';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-6">
      <span className="text-xs font-mono font-semibold text-[#141414]/40 uppercase tracking-widest block">
        Errore 404
      </span>
      <h1 data-split className="text-3xl sm:text-5xl font-semibold text-[#141414]">
        Pagina non trovata
      </h1>
      <p className="text-xs sm:text-sm text-[#141414]/80 max-w-md mx-auto leading-relaxed">
        Il percorso specificato non esiste o è stato spostato. Torna alla pagina iniziale o consulta i lavori realizzati.
      </p>
      <div className="pt-4 flex justify-center gap-4">
        <Link to="/" label="Home" className="btn btn--solid">
          Torna alla Home
        </Link>
        <Link to="/preventivo" label="Preventivo" className="btn">
          Richiedi preventivo
        </Link>
      </div>
    </div>
  );
}
