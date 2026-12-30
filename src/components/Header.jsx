import React, { useState } from 'react';
import Link from './Link';

export default function Header({ currentPath }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/lavori', label: 'Lavori' },
    { to: '/servizi', label: 'Servizi' },
    { to: '/contatti', label: 'Contatti' },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#f4f3f0]/95 backdrop-blur-md border-b border-[#d9d7d2] transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 sm:h-22 flex items-center justify-between">
        
        {/* Brand / Logo Elegante: stile immagine di riferimento (Cormorant Garamond) */}
        <Link to="/" label="Home" className="flex items-center group text-decoration-none py-2">
          <span className="font-serif text-2xl sm:text-[28px] font-normal tracking-[-0.01em] text-[#141414] leading-none">
            Forma &amp; Luce
          </span>
        </Link>

        {/* Desktop Navigation con effetto hover elegante stile World Music Studio */}
        <nav className="hidden md:flex items-center gap-9" aria-label="Navigazione principale">
          {navItems.map((item) => {
            const isActive = currentPath === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                label={item.label}
                className={`text-xs uppercase tracking-[0.14em] py-1.5 transition-all duration-300 hover-underline-reveal ${
                  isActive
                    ? 'text-[#141414] font-semibold after:scale-x-100'
                    : 'text-[#141414]/65 font-medium hover:text-[#141414]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Direct Phone */}
        <div className="hidden sm:flex items-center gap-5">
          <a
            href="tel:3452201831"
            className="text-xs font-medium tracking-wide text-[#141414]/75 hover:text-[#141414] transition-colors py-2 px-1 hover-underline-reveal"
          >
            345 220 1831
          </a>
          <Link
            to="/preventivo"
            label="Preventivo"
            className="btn btn--solid text-xs py-2 px-5 tracking-wider uppercase"
          >
            Richiedi preventivo
          </Link>
        </div>

        {/* Mobile Hamburger Toggle con trasformazione fluida in 'X' */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 text-[#141414] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-[2px]"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
        >
          <div className="w-5 h-3.5 relative flex flex-col justify-between">
            <span
              className={`block w-5 h-0.5 bg-[#141414] transition-all duration-300 origin-center ${
                mobileMenuOpen ? 'rotate-45 translate-y-[6px]' : ''
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-[#141414] transition-all duration-300 origin-center ${
                mobileMenuOpen ? '-rotate-45 -translate-y-[6px]' : ''
              }`}
            />
          </div>
        </button>

      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#d9d7d2] bg-[#f4f3f0] px-4 py-6 space-y-4 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-1" aria-label="Menu mobile">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                label={item.label}
                onClick={handleNavClick}
                className={`text-xs tracking-[0.14em] uppercase py-3 min-h-[44px] flex items-center border-b border-[#d9d7d2]/40 transition-colors ${
                  currentPath === item.to ? 'font-semibold text-[#141414]' : 'text-[#141414]/70 hover:text-[#141414]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-2.5">
            <Link
              to="/preventivo"
              label="Preventivo"
              onClick={handleNavClick}
              className="btn btn--solid w-full text-center py-3 text-xs uppercase tracking-wider min-h-[44px] flex items-center justify-center"
            >
              Richiedi preventivo
            </Link>
            <a
              href="tel:3452201831"
              className="btn w-full text-center py-2.5 text-xs uppercase tracking-wider border border-[#141414]/30 text-[#141414]/80 min-h-[44px] flex items-center justify-center"
            >
              Chiama: 345 220 1831
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
