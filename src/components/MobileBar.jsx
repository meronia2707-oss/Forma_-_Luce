import React from 'react';

export default function MobileBar() {
  const waUrl = "https://wa.me/393452201831?text=Buongiorno%2C%20vorrei%20richiedere%20un%20preventivo%20per%20un%20intervento.";

  return (
    <aside 
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#f4f3f0] border-t border-[#d9d7d2] px-4 py-2.5 md:hidden flex gap-2.5"
      aria-label="Contatto rapido mobile"
    >
      <a
        href="tel:3452201831"
        className="flex-1 min-h-[44px] flex items-center justify-center text-xs font-semibold uppercase tracking-wider text-[#141414] border border-[#141414] rounded-[2px] bg-transparent active:bg-[#141414] active:text-[#f4f3f0] transition-colors"
      >
        Chiama
      </a>
      <a
        href={waUrl}
        target="_blank"
        rel="noreferrer"
        className="flex-1 min-h-[44px] flex items-center justify-center text-xs font-semibold uppercase tracking-wider text-[#f4f3f0] bg-[#141414] border border-[#141414] rounded-[2px] active:bg-transparent active:text-[#141414] transition-colors"
      >
        Scrivi su WhatsApp
      </a>
    </aside>
  );
}
