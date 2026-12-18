import React from 'react';

/**
 * Link con transizione di pagina pannello (effetto 13).
 * Intercetta la navigazione interna per eseguire coverPanel -> cambio rotta -> revealPanel.
 */
export default function Link({ to, label, className = '', children, onClick, ...props }) {
  const handleClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    
    // Se è un link ad ancora interna nella stessa pagina, lascia scorrere normalmente
    if (to.startsWith('#')) return;

    e.preventDefault();
    if (onClick) onClick(e);

    // Esegui la navigazione personalizzata tramite evento globale
    window.dispatchEvent(
      new CustomEvent('app:navigate', {
        detail: { to, label: label || (typeof children === 'string' ? children : '') },
      })
    );
  };

  return (
    <a href={to} onClick={handleClick} className={className} data-label={label} {...props}>
      {children}
    </a>
  );
}
