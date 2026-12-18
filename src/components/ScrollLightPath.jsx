import React, { useEffect, useRef, useState } from 'react';

export default function ScrollLightPath({ onZoneChange }) {
  const [particle, setParticle] = useState({ x: 0, y: 0, velocity: 0 });
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let animId;
    let targetY = 0;
    let currentY = 0;
    let currentX = 0;
    let targetX = 0;
    let lastScrollY = window.scrollY || 0;
    let scrollVelocity = 0;

    const computeTargetPositions = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const vh = window.innerHeight || 800;
      const vw = window.innerWidth || 1200;
      const docHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight,
        document.body.offsetHeight
      );
      const maxScroll = Math.max(1, docHeight - vh);
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      // Calculate instantaneous scroll velocity
      const delta = Math.abs(scrollY - lastScrollY);
      scrollVelocity = scrollVelocity * 0.85 + delta * 0.15;
      lastScrollY = scrollY;

      // Keep particle visible inside the current viewport for 95% of the journey
      // Float naturally around 40% - 55% of the visible viewport
      const viewportTargetY = scrollY + vh * 0.48;

      // Sinuous, elegant horizontal S-curves based on scroll progress
      // Only at the very end (progress > 0.90) it straightens out to the center
      let posX;
      if (progress < 0.90) {
        // Multi-frequency smooth harmonic curve
        // Weaves across 18% to 82% of screen width
        const minX = vw > 768 ? vw * 0.20 : vw * 0.15;
        const maxX = vw > 768 ? vw * 0.80 : vw * 0.85;
        const midX = vw * 0.50;
        const amplitude = (maxX - minX) * 0.5;

        // Smooth composite wave: broad wave + secondary swell
        const wave = Math.sin(progress * Math.PI * 3.5) * 0.75 + Math.sin(progress * Math.PI * 1.5) * 0.25;
        posX = midX + wave * amplitude;
      } else {
        // Last 10%: straightens out directly into the center (50% width)
        const straightenProgress = (progress - 0.90) / 0.10; // 0 to 1
        const lastCurvedX = vw * 0.50 + Math.sin(0.90 * Math.PI * 3.5) * ((vw * 0.80 - vw * 0.20) * 0.5 * 0.75);
        posX = lastCurvedX + (vw * 0.50 - lastCurvedX) * Math.min(1, straightenProgress * 1.5);
      }

      // At the very top (progress < 0.02), anchor nicely near hero headline
      if (progress < 0.02) {
        targetY = scrollY + Math.min(320, vh * 0.38);
        targetX = vw > 768 ? vw * 0.65 : vw * 0.75;
      } else if (progress > 0.98) {
        // At the very bottom, drop directly onto the CTA button
        targetY = docHeight - 220;
        targetX = vw * 0.50;
      } else {
        targetY = viewportTargetY;
        targetX = posX;
      }

      // Check proximity zones for card interactions
      if (onZoneChange) {
        if (targetY < 900) onZoneChange('hero');
        else if (targetY < 1700) onZoneChange('pillars');
        else if (targetY < 2500) onZoneChange('project-1');
        else if (targetY < 3300) onZoneChange('project-2');
        else if (targetY < 4200) onZoneChange('preventivatore');
        else onZoneChange('cta');
      }
    };

    // Initialize position
    computeTargetPositions();
    currentX = targetX;
    currentY = targetY;
    setParticle({ x: currentX, y: currentY, velocity: 0 });
    setIsReady(true);

    const onScroll = () => {
      computeTargetPositions();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', computeTargetPositions);

    // High performance animation loop with weighted spring-damping
    let time = 0;
    const loop = () => {
      time += 0.03;

      // Organic idle hover (subtle micro-oscillation when not scrolling)
      const idleHoverX = Math.sin(time * 0.7) * 4;
      const idleHoverY = Math.cos(time * 0.9) * 4;

      // Fluid spring-lerp interpolation (fast response, zero stutter)
      const lerpFactor = 0.11;
      currentX += (targetX + idleHoverX - currentX) * lerpFactor;
      currentY += (targetY + idleHoverY - currentY) * lerpFactor;

      setParticle({
        x: currentX,
        y: currentY,
        velocity: Math.min(25, scrollVelocity)
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', computeTargetPositions);
      cancelAnimationFrame(animId);
    };
  }, [onZoneChange]);

  if (!isReady) return null;

  // Dynamic flare size based on scroll velocity (faster scroll = brighter trail flare)
  const flareScale = 1 + Math.min(0.35, particle.velocity * 0.02);

  return (
    <div 
      className="absolute top-0 left-0 w-full pointer-events-none z-30 overflow-visible"
      style={{ height: '100%' }}
      aria-hidden="true"
    >
      {/* 
        NO DASHED PATH. NO TRAIL / SCIA.
        ONLY the pure, smooth, glowing floating LED particle and its multi-layered volumetric halo.
      */}
      <div 
        className="absolute top-0 left-0 transition-transform duration-75 ease-out will-change-transform"
        style={{
          transform: `translate3d(${particle.x}px, ${particle.y}px, 0)`
        }}
      >
        <div 
          className="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
          style={{ transform: `scale(${flareScale})` }}
        >
          {/* Layer 1: Outermost Ambient Volumetric Bloom (Warm Amber & Soft Cyan) */}
          <div 
            className="absolute rounded-full pointer-events-none"
            style={{
              width: '130px',
              height: '130px',
              background: 'radial-gradient(circle, rgba(245, 158, 11, 0.45) 0%, rgba(251, 191, 36, 0.25) 35%, rgba(56, 189, 248, 0.12) 60%, transparent 75%)',
              filter: 'blur(16px)',
              mixBlendMode: 'screen'
            }}
          />

          {/* Layer 2: Mid-range Warm Corona (3000K LED glow) */}
          <div 
            className="absolute rounded-full pointer-events-none"
            style={{
              width: '56px',
              height: '56px',
              background: 'radial-gradient(circle, rgba(254, 243, 199, 0.95) 0%, rgba(245, 158, 11, 0.8) 50%, transparent 75%)',
              filter: 'blur(7px)'
            }}
          />

          {/* Layer 3: Concentrated Brilliant Halo */}
          <div 
            className="absolute rounded-full pointer-events-none"
            style={{
              width: '26px',
              height: '26px',
              background: 'rgba(251, 191, 36, 0.95)',
              filter: 'blur(2.5px)',
              boxShadow: '0 0 25px #FBBF24, 0 0 50px rgba(245, 158, 11, 0.6)'
            }}
          />

          {/* Layer 4: Ultra-Bright COB LED Diode Core (Intense White-Warm Light) */}
          <div 
            className="relative rounded-full bg-[#FFFFFF] shadow-[0_0_12px_#FFFBEB]"
            style={{
              width: '10px',
              height: '10px'
            }}
          />

          {/* Layer 5: Subtle pulsing electric cyan aura ring */}
          <div 
            className="absolute rounded-full border border-sky-400/50 animate-ping pointer-events-none"
            style={{
              width: '32px',
              height: '32px',
              animationDuration: '2.8s'
            }}
          />
        </div>
      </div>
    </div>
  );
}
