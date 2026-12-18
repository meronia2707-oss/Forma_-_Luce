import { lazy, Suspense, useEffect, useState } from 'react';

// three.js e React Three Fiber vengono scaricati solo quando servono davvero:
// su telefono, con movimento ridotto o prima di un hover non pesano nulla.
const RippleCanvas = lazy(() => import('./RippleCanvas.jsx'));

const DESKTOP_QUERY =
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

/**
 * Foto con leggera ondulazione al passaggio del mouse.
 *
 * Props:
 *  - src, alt: come una normale <img>
 *  - aspectRatio: es. '4 / 3'
 *  - amp: forza dell'onda in unità di immagine. 0.005 equivale a "2-3" nella demo.
 *         Intervallo consigliato 0.003 - 0.008. Oltre 0.01 inizia a storpiare.
 *
 * Usala solo su 2-3 foto chiave (home e galleria).
 */
export default function RippleImage({ src, alt = '', aspectRatio = '4 / 3', amp = 0.005, className, style }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <div className={className} style={{ position: 'relative', overflow: 'hidden', aspectRatio, ...style }}>
      {/* L'immagine vera resta sempre: serve a Google, agli screen reader e come fallback su mobile */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
      {enabled && (
        <Suspense fallback={null}>
          <div style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
            <RippleCanvas src={src} amp={amp} />
          </div>
        </Suspense>
      )}
    </div>
  );
}
