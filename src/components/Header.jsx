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
        
        {/* Brand / Logo Elegante */}
        <Link to="/" label="Home" className="flex items-center gap-2.5 group text-decoration-none py-2">
          <span className="font-semibold text-lg sm:text-xl tracking-tight text-[#141414] uppercase">
            Forma <span className="font-serif italic font-normal text-xl sm:text-2xl normal-case text-[#141414]">&amp; Luce</span>
          </span>
          <span 
            className="w-1.5 h-1.5 rounded-full inline-block transition-transform duration-300 group-hover:scale-125"
            style={{ backgroundColor: 'var(--accent-yellow)' }}
            aria-hidden="true"
          />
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
            to="/contatti"
            label="Contatti"
            className="btn btn--solid text-xs py-2 px-5 tracking-wider uppercase"
          >
            Richiedi preventivo
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#141414] focus:outline-none"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
        >
          <span className="block w-5 h-0.5 bg-[#141414] mb-1.5 transition-transform" />
          <span className="block w-5 h-0.5 bg-[#141414]" />
        </button>

      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#d9d7d2] bg-[#f4f3f0] px-4 py-6 space-y-4">
          <nav className="flex flex-col space-y-3" aria-label="Menu mobile">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                label={item.label}
                onClick={handleNavClick}
                className={`text-sm tracking-wider uppercase py-2 border-b border-[#d9d7d2]/40 ${
                  currentPath === item.to ? 'font-semibold text-[#141414]' : 'text-[#141414]/70'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-3">
            <Link
              to="/contatti"
              label="Contatti"
              onClick={handleNavClick}
              className="btn btn--solid w-full text-center py-3 text-xs uppercase tracking-wider"
            >
              Richiedi preventivo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
