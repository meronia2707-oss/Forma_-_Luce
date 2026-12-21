import React, { useEffect, useRef, useState } from 'react';

/**
 * CustomCursor - Stile fluido ultra-reattivo (Awwwards/Apple/World Music Studio).
 * - Dot centrale ancorato al pixel esatto del cursore (zero lag, zero scatti).
 * - Cerchio esterno fluido con lerp continuo a 60-120fps (movimento liquido senza scatti).
 * - Espansione magnetica morbida su link, bottoni e card interattive.
 * - Disattivazione automatica su touch/mobile e prefers-reduced-motion.
 */
export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const dotRef = useRef(null);
  const circleRef = useRef(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const circlePos = useRef({ x: -100, y: -100 });
  const rafId = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) return;

    setMounted(true);
    document.documentElement.classList.add('has-custom-cursor');

    const onMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (!isVisible) setIsVisible(true);

      // Posizionamento istantaneo senza lag per il dot centrale
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      // Rilevamento elementi interattivi per espansione fluida del cerchio
      const target = e.target;
      if (!target) return;

      const interactive = target.closest(
        'a, button, [role="button"], input, select, textarea, .cursor-pointer, .interactive-card, [data-ba], .btn'
      );

      setIsHovered(Boolean(interactive));
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Loop di animazione a 60-120fps per il cerchio esterno con LERP liquido
    const LERP = 0.24;
    const animate = () => {
      circlePos.current.x += (mousePos.current.x - circlePos.current.x) * LERP;
      circlePos.current.y += (mousePos.current.y - circlePos.current.y) * LERP;

      if (circleRef.current) {
        circleRef.current.style.transform = `translate3d(${circlePos.current.x}px, ${circlePos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [isVisible]);

  if (!mounted) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[999999] overflow-hidden transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Dot centrale inchiostro / accento sempre incollato al cursore */}
      <div
        ref={dotRef}
        className="pointer-events-none absolute left-0 top-0 w-1.5 h-1.5 rounded-full bg-[#141414] will-change-transform"
      />

      {/* Cerchio esterno fluido a inseguimento con LERP */}
      <div
        ref={circleRef}
        className={`pointer-events-none absolute left-0 top-0 rounded-full border will-change-transform transition-[width,height,border-color,background-color] duration-250 ease-out ${
          isHovered
            ? 'w-12 h-12 border-[#141414] bg-[#141414]/[0.06] shadow-[0_0_15px_rgba(209,174,46,0.25)]'
            : 'w-7 h-7 border-[#141414]/35 bg-transparent'
        }`}
      />
    </div>
  );
}
