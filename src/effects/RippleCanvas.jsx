import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Un'onda circolare attorno al cursore. L'immagine viene spostata solo di pochissimo.
const fragmentShader = /* glsl */ `
  precision highp float;
  uniform sampler2D uTex;
  uniform vec2 uMouse;
  uniform float uTime;
  uniform float uStrength;   // 0..1, segue la velocità del mouse
  uniform float uAmp;        // ampiezza massima (unità di immagine)
  uniform float uAspect;     // larghezza / altezza del contenitore
  uniform float uImgAspect;  // larghezza / altezza della foto
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - uMouse;
    p.y /= uAspect;                          // distanza circolare, non ovale
    float d = length(p) + 0.0001;
    vec2 dir = p / d;
    float falloff = exp(-d * d / (2.0 * 0.17 * 0.17));
    float wave = sin(d * 67.0 - uTime * 7.0) * falloff * uAmp * uStrength;
    vec2 off = dir * wave;
    off.y *= uAspect;
    vec2 uv = vUv + off;

    // object-fit: cover
    float r = uAspect / uImgAspect;
    if (r > 1.0) { uv.y = (uv.y - 0.5) / r + 0.5; }
    else { uv.x = (uv.x - 0.5) * r + 0.5; }

    gl_FragColor = texture2D(uTex, uv);
    #include <colorspace_fragment>
  }
`;

function Plane({ src, amp }) {
  const texture = useLoader(THREE.TextureLoader, src);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;

  const { viewport, size, invalidate } = useThree();
  const matRef = useRef();
  const motion = useRef({ target: 0, strength: 0, last: null });

  const uniforms = useMemo(
    () => ({
      uTex: { value: texture },
      uMouse: { value: new THREE.Vector2(-10, -10) },
      uTime: { value: 0 },
      uStrength: { value: 0 },
      uAmp: { value: amp },
      uAspect: { value: 1 },
      uImgAspect: { value: texture.image.width / texture.image.height },
    }),
    [texture] // eslint-disable-line react-hooks/exhaustive-deps
  );

  useFrame((state, delta) => {
    const m = motion.current;
    const k = delta * 60; // stessa resa a 60 e a 120 Hz
    m.target *= Math.pow(0.95, k);
    m.strength += (m.target - m.strength) * (1 - Math.pow(0.85, k));

    const u = matRef.current.uniforms;
    u.uTime.value = state.clock.elapsedTime;
    u.uAspect.value = size.width / size.height;
    u.uAmp.value = amp;

    if (m.strength > 0.002 || m.target > 0.002) {
      u.uStrength.value = m.strength;
      state.invalidate(); // continua a disegnare finché l'onda non si spegne
    } else {
      m.strength = 0;
      m.target = 0;
      u.uStrength.value = 0; // ultimo frame a immagine ferma, poi il canvas si riposa
    }
  });

  const onMove = (e) => {
    if (!e.uv) return;
    const m = motion.current;
    const aspect = size.width / size.height;
    if (m.last) {
      const dx = (e.uv.x - m.last.x);
      const dy = (e.uv.y - m.last.y) / aspect;
      m.target = Math.min(1, m.target + Math.hypot(dx, dy) * 10);
    }
    m.last = { x: e.uv.x, y: e.uv.y };
    matRef.current.uniforms.uMouse.value.set(e.uv.x, e.uv.y);
    invalidate();
  };

  const onOut = () => {
    motion.current.last = null;
    motion.current.target = 0;
    invalidate();
  };

  return (
    <mesh scale={[viewport.width, viewport.height, 1]} onPointerMove={onMove} onPointerOut={onOut}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial ref={matRef} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} />
    </mesh>
  );
}

export default function RippleCanvas({ src, amp = 0.005 }) {
  return (
    <Canvas
      frameloop="demand" // disegna solo quando serve: niente consumo a mouse fermo
      dpr={[1, 1.5]}
      flat
      gl={{ antialias: false, alpha: false, powerPreference: 'low-power' }}
      style={{ width: '100%', height: '100%' }}
    >
      <Plane src={src} amp={amp} />
    </Canvas>
  );
}
