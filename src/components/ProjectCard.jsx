import React from 'react';
import Link from './Link';
import RippleImage from '../effects/RippleImage';
import '../effects/project-cards.css';

/**
 * Scheda progetto con effetto hover "che si stringe" (clip-path inset sincronizzato).
 * Utilizza il componente Link con transizione a pannello per non ricaricare la pagina.
 */
export default function ProjectCard({
  to = '/preventivo',
  src,
  alt = '',
  category = 'Cartongesso',
  year = '2026',
  place = 'Monza e Brianza',
  title = 'Progetto sartoriale',
  desc = '',
  priority = false,
  aspectRatio = '4 / 3',
  children,
}) {
  return (
    <Link to={to} label={title} className="pcard">
      <div className="pcard__media" style={{ aspectRatio }}>
        <div className="pcard__img">
          {children ? (
            children
          ) : (
            <RippleImage
              src={src}
              alt={alt}
              aspectRatio={aspectRatio}
              amp={0.005}
              className="w-full h-full"
            />
          )}
        </div>
      </div>

      <div className="pcard__meta">
        <span>{category}</span>
        <span>{year}</span>
        <span>{place}</span>
      </div>

      <div className="pcard__bottom">
        <h3 className="pcard__title">{title}</h3>
        <span className="pcard__arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M2 12h19M14 5l7 7-7 7" />
          </svg>
        </span>
      </div>

      {desc && (
        <p className="pcard__desc">
          {desc}
        </p>
      )}
    </Link>
  );
}
