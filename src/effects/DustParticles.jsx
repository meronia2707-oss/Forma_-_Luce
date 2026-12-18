import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uBox;      // dimensioni del contenitore in pixel
  uniform float uSize;
  uniform float uDpr;
  attribute vec3 aRand;
  varying float vAlpha;
  varying float vTint;

  void main() {
    // deriva lenta verso l'alto, con ritorno in basso quando esce
    float y = fract(position.y + uTime * (0.008 + aRand.y * 0.018));
    // leggero dondolio laterale
    float x = position.x + sin(uTime * (0.12 + aRand.x * 0.25) + aRand.z * 6.2831) * 0.012;
    vec2 px = (vec2(x, y) - 0.5) * uBox;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(px, 0.0, 1.0);
    gl_PointSize = uSize * (0.55 + aRand.x * 0.9) * uDpr;

    float edge = smoothstep(0.0, 0.1, y) * smoothstep(1.0, 0.9, y); // sfuma ai bordi alto/basso
    vAlpha = (0.18 + aRand.y * 0.3) * edge;
    vTint = step(0.9, aRand.z); // circa 1 puntino su 10 è giallo tenue
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying float vAlpha;
  varying float vTint;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.12, d) * vAlpha;
    vec3 dark = vec3(0.10);
    vec3 warm = vec3(0.82, 0.68, 0.18); // giallo spento, non acceso
    gl_FragColor = vec4(mix(dark, warm, vTint), a);
  }
`;

function Dust({ count, dotSize }) {
  const { size, gl } = useThree();
  const matRef = useRef();

  const { positions, rands } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const rands = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = Math.random();
      positions[i * 3 + 1] = Math.random();
      positions[i * 3 + 2] = 0;
      rands[i * 3] = Math.random();
      rands[i * 3 + 1] = Math.random();
      rands[i * 3 + 2] = Math.random();
    }
    return { positions, rands };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBox: { value: new THREE.Vector2(1, 1) },
      uSize: { value: dotSize },
      uDpr: { value: 1 },
    }),
    [dotSize]
  );

  useFrame((state) => {
    const u = matRef.current.uniforms;
    u.uTime.value = state.clock.elapsedTime;
    u.uBox.value.set(size.width, size.height);
    u.uDpr.value = gl.getPixelRatio();
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aRand" args={[rands, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Polvere sottile in sospensione, da mettere dentro la sezione hero (position: relative).
 *
 * <section style={{ position: 'relative' }}>
 *   <DustParticles />
 *   ...contenuto...
 * </section>
 *
 * Props: count (default 180), dotSize in pixel (default 3).
 * Su telefono usa il 40% dei puntini. Con movimento ridotto non viene mostrata.
 * Si ferma da sola quando esce dallo schermo o la scheda è in background.
 */
export default function DustParticles({ count = 180, dotSize = 3, className, style }) {
  const wrapRef = useRef(null);
  const [allowed, setAllowed] = useState(false);
  const [fine, setFine] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => { setAllowed(motion.matches); setFine(pointer.matches); };
    update();
    motion.addEventListener('change', update);
    pointer.addEventListener('change', update);
    return () => {
      motion.removeEventListener('change', update);
      pointer.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const n = fine ? count : Math.round(count * 0.4);

  return (
    <div
      ref={wrapRef}
      className={className}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', ...style }}
    >
      {allowed && (
        <Canvas
          orthographic
          camera={{ zoom: 1, position: [0, 0, 10] }}
          frameloop={visible ? 'always' : 'never'}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
          style={{ width: '100%', height: '100%' }}
        >
          <Dust count={n} dotSize={dotSize} />
        </Canvas>
      )}
    </div>
  );
}
