import React from 'react';

/**
 * Componente Slider Prima/Dopo (Effetto 7).
 * Utilizza le classi .ba gestite da effects.js.
 */
export default function BeforeAfterSlider({
  beforeSrc,
  beforeAlt = "Stato prima dei lavori",
  afterSrc,
  afterAlt = "Stato dopo i lavori",
  beforeTag = "Prima",
  afterTag = "Dopo",
  aspectRatio = "4 / 3",
  className = "",
}) {
  return (
    <div
      className={`ba ${className}`}
      data-ba
      style={{ aspectRatio }}
    >
      <img src={afterSrc} alt={afterAlt} loading="lazy" />
      <div className="ba__before">
        <img src={beforeSrc} alt={beforeAlt} loading="lazy" />
      </div>
      <span className="ba__tag ba__tag--before">{beforeTag}</span>
      <span className="ba__tag ba__tag--after">{afterTag}</span>
      <div
        className="ba__handle"
        role="slider"
        tabIndex={0}
        aria-label="Confronto prima e dopo"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={50}
      >
        <span className="ba__knob" aria-hidden="true">‹›</span>
      </div>
    </div>
  );
}
