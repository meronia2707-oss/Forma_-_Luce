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
    <header className="sticky top-0 z-40 bg-[#f4f3f0] border-b border-[#d9d7d2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <Link to="/" label="Home" className="flex items-center gap-2 group text-decoration-none">
          <span className="font-semibold text-lg sm:text-xl tracking-tight text-[#141414]">
            FORMA &amp; LUCE
          </span>
          <span 
            className="w-1.5 h-1.5 rounded-full inline-block"
            style={{ backgroundColor: 'var(--accent-yellow)' }}
            aria-hidden="true"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navigazione principale">
          {navItems.map((item) => {
            const isActive = currentPath === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                label={item.label}
                className={`text-sm tracking-wide transition-colors py-1 border-b ${
                  isActive
                    ? 'text-[#141414] font-semibold border-[#141414]'
                    : 'text-[#141414]/70 font-normal border-transparent hover:text-[#141414]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Direct Phone */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href="tel:3452201831"
            className="text-xs font-medium text-[#141414]/80 hover:text-[#141414] transition-colors py-2 px-1"
          >
            345 220 1831
          </a>
          <Link
            to="/contatti"
            label="Contatti"
            className="btn btn--solid text-xs py-2 px-4"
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
          <span className="block w-6 h-0.5 bg-[#141414] mb-1.5 transition-transform" />
          <span className="block w-6 h-0.5 bg-[#141414]" />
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
                className={`text-base py-2 border-b border-[#d9d7d2]/40 ${
                  currentPath === item.to ? 'font-semibold text-[#141414]' : 'text-[#141414]/80'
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
              className="btn btn--solid w-full text-center py-3"
            >
              Richiedi preventivo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
