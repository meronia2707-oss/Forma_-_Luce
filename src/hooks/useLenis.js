import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let activeLenis = null;

export function scrollTo(target, options = {}) {
  if (activeLenis) {
    activeLenis.scrollTo(target, options);
  } else if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

/**
 * Hook per lo smooth scroll inerziale liquido a 120fps (zero scatti con mousewheel o trackpad).
 * Sincronizzato direttamente con il ticker di GSAP e ScrollTrigger.
 */
export function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Su dispositivi touch e smartphone (iOS Safari / Android) lasciamo lo scorrimento nativo
    // per evitare l'effetto gommoso o ritardi al tocco del dito.
    // Lenis opera solo su desktop/mousewheel dove l'inerzia fluida fa la differenza.
    const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
    if (isTouch) {
      document.documentElement.classList.add('lenis-ready');
      return;
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      autoResize: true,
    });

    activeLenis = lenis;
    lenisRef.current = lenis;
    document.documentElement.classList.add('lenis-ready');

    // Sincronizzazione atomica con GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const updateRaf = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateRaf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateRaf);
      lenis.destroy();
      if (activeLenis === lenis) activeLenis = null;
      lenisRef.current = null;
      document.documentElement.classList.remove('lenis-ready');
    };
  }, []);

  return lenisRef;
}
