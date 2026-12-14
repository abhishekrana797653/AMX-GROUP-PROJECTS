import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

function parseMrrpPoints(buffer) {
  const view = new DataView(buffer);
  const count = view.getUint32(4, true);
  const aspect = view.getFloat32(8, true) || 1.25;
  const u16 = new Uint16Array(buffer, 12, count * 2);

  const stride = count > 80000 ? 2 : 1;
  const outCount = Math.floor(count / stride);
  const positions = new Float32Array(outCount * 3);
  const randoms = new Float32Array(outCount * 3);

  const height = 3.25;
  const width = height * aspect;

  for (let i = 0; i < outCount; i++) {
    const idx = i * stride * 2;
    const nx = u16[idx] / 65535 - 0.5;
    const ny = 0.5 - u16[idx + 1] / 65535;
    positions[i * 3] = nx * width;
    positions[i * 3 + 1] = ny * height;
    positions[i * 3 + 2] = Math.sin(i * 12.9898) * 0.03;

    const a = Math.sin(i * 78.233) * 43758.5453;
    const b = Math.sin(i * 45.164) * 24634.6345;
    const c = Math.sin(i * 93.719) * 19384.1234;
    randoms[i * 3] = (a - Math.floor(a) - 0.5) * 4.2;
    randoms[i * 3 + 1] = (b - Math.floor(b) - 0.5) * 3.4;
    randoms[i * 3 + 2] = (c - Math.floor(c) - 0.5) * 3.0;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 3));
  return geo;
}

function createParticleMaterial(colorHex) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uScatter: { value: 1.0 },
      uOpacity: { value: 0.0 },
      uColor: { value: new THREE.Color(colorHex) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: `
      attribute vec3 aRandom;
      uniform float uTime;
      uniform float uScatter;
      uniform float uPixelRatio;
      varying float vAlpha;

      void main() {
        vec3 pos = position;
        float wave = sin(uTime * 0.8 + position.x * 2.0 + position.y * 1.8) * 0.012;
        pos += aRandom * uScatter;
        pos.y += wave * uScatter;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = (2.4 + (1.0 - uScatter) * 1.1) * uPixelRatio * (4.6 / max(1.0, -mvPosition.z));
        vAlpha = 1.0 - smoothstep(0.55, 1.25, uScatter);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vAlpha;

      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float soft = smoothstep(0.5, 0.08, d);
        gl_FragColor = vec4(uColor, soft * vAlpha * uOpacity);
      }
    `,
  });
}

function plateauCurve(p, fadeInStart, holdStart, holdEnd, fadeOutEnd) {
  if (p <= fadeInStart || p >= fadeOutEnd) return 0;
  if (p >= holdStart && p <= holdEnd) return 1;
  if (p < holdStart) {
    const t = (p - fadeInStart) / (holdStart - fadeInStart);
    return t * t * (3 - 2 * t);
  }
  const t = 1 - (p - holdEnd) / (fadeOutEnd - holdEnd);
  return t * t * (3 - 2 * t);
}

// Clean drawn architectural paintings (no photos) that emerge from the dust
function ResidencesPainting() {
  return (
    <svg viewBox="0 0 560 400" className="w-full h-auto" fill="none">
      {/* Classical Villa & Colonnade Elevation */}
      <line x1="30" y1="340" x2="530" y2="340" stroke="#57534a" strokeWidth="1.1" />
      <line x1="50" y1="350" x2="510" y2="350" stroke="#c69b57" strokeWidth="0.7" />
      {/* Pediment */}
      <polygon points="100,130 280,62 460,130" stroke="#3f3b33" strokeWidth="1.2" />
      <polygon points="126,125 280,72 434,125" stroke="#c69b57" strokeWidth="0.8" />
      <rect x="104" y="130" width="352" height="16" stroke="#3f3b33" strokeWidth="1" />
      {/* Flanking Wings */}
      <rect x="60" y="168" width="44" height="172" stroke="#57534a" strokeWidth="0.9" />
      <rect x="456" y="168" width="44" height="172" stroke="#57534a" strokeWidth="0.9" />
      <line x1="54" y1="168" x2="104" y2="168" stroke="#3f3b33" strokeWidth="1" />
      <line x1="456" y1="168" x2="506" y2="168" stroke="#3f3b33" strokeWidth="1" />
      {/* Tall Arched Windows & Columns */}
      {[132, 188, 244, 316, 372, 428].map((x) => (
        <g key={x}>
          <rect x={x - 7} y="146" width="14" height="194" stroke="#3f3b33" strokeWidth="0.95" />
          <line x1={x} y1="146" x2={x} y2="340" stroke="#c69b57" strokeWidth="0.45" strokeOpacity="0.6" />
        </g>
      ))}
      {/* Central Grand Portal Arch */}
      <path d="M 258 340 L 258 232 A 22 22 0 0 1 302 232 L 302 340" stroke="#885e24" strokeWidth="1.15" />
      {/* Balcony Cornice */}
      <line x1="104" y1="238" x2="456" y2="238" stroke="#57534a" strokeWidth="0.8" strokeDasharray="3 3" />
      {/* Soft Sun / Halo */}
      <circle cx="280" cy="110" r="92" stroke="#c69b57" strokeWidth="0.55" strokeOpacity="0.45" strokeDasharray="3 5" />
    </svg>
  );
}

function LandscapingPainting() {
  return (
    <svg viewBox="0 0 560 400" className="w-full h-auto" fill="none">
      {/* Horizon & Reflecting Pool */}
      <line x1="30" y1="295" x2="530" y2="295" stroke="#57534a" strokeWidth="1" />
      <ellipse cx="280" cy="318" rx="185" ry="26" stroke="#c69b57" strokeWidth="1" />
      <ellipse cx="280" cy="318" rx="135" ry="16" stroke="#57534a" strokeWidth="0.65" strokeDasharray="4 4" />
      {/* Garden Pavilion */}
      <path d="M 210 295 L 210 190 L 350 190 L 350 295" stroke="#3f3b33" strokeWidth="1.1" />
      <path d="M 202 190 Q 280 142 358 190" stroke="#3f3b33" strokeWidth="1.15" />
      <path d="M 244 295 L 244 228 A 36 36 0 0 1 316 228 L 316 295" stroke="#885e24" strokeWidth="1" />
      {/* Cypress Trees */}
      {[95, 145, 415, 465].map((x, idx) => (
        <g key={x}>
          <path
            d={`M ${x} 295 L ${x} 165`}
            stroke="#57534a"
            strokeWidth="0.9"
          />
          <path
            d={`M ${x - 16} 265 Q ${x} ${115 + idx * 8} ${x + 16} 265 Z`}
            stroke="#3f3b33"
            strokeWidth="0.95"
          />
        </g>
      ))}
      {/* Water Ripples */}
      <line x1="175" y1="358" x2="385" y2="358" stroke="#c69b57" strokeWidth="0.7" />
      <line x1="215" y1="368" x2="345" y2="368" stroke="#57534a" strokeWidth="0.55" strokeOpacity="0.6" />
    </svg>
  );
}

function AmenitiesPainting() {
  return (
    <svg viewBox="0 0 560 400" className="w-full h-auto" fill="none">
      {/* Grand Conservatory Colonnade & Terrace */}
      <line x1="30" y1="330" x2="530" y2="330" stroke="#57534a" strokeWidth="1.1" />
      <line x1="65" y1="120" x2="495" y2="120" stroke="#3f3b33" strokeWidth="1.15" />
      <line x1="75" y1="134" x2="485" y2="134" stroke="#c69b57" strokeWidth="0.8" />
      {/* 5 Classical Arches */}
      {[120, 200, 280, 360, 440].map((cx) => (
        <g key={cx}>
          <path
            d={`M ${cx - 32} 330 L ${cx - 32} 200 A 32 32 0 0 1 ${cx + 32} 200 L ${cx + 32} 330`}
            stroke="#3f3b33"
            strokeWidth="1.05"
          />
          <path
            d={`M ${cx - 22} 330 L ${cx - 22} 206 A 22 22 0 0 1 ${cx + 22} 206 L ${cx + 22} 330`}
            stroke="#c69b57"
            strokeWidth="0.6"
            strokeOpacity="0.75"
          />
        </g>
      ))}
      {/* Terrace Steps */}
      <rect x="150" y="330" width="260" height="9" stroke="#57534a" strokeWidth="0.85" />
      <rect x="130" y="339" width="300" height="9" stroke="#57534a" strokeWidth="0.85" />
      <circle cx="280" cy="215" r="135" stroke="#c69b57" strokeWidth="0.5" strokeOpacity="0.4" strokeDasharray="3 5" />
    </svg>
  );
}

export default function HeroScene() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const bgRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let targetP = 0;
    let currentP = 0;
    let rafId = 0;

    const readScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      targetP = Math.min(1, Math.max(0, -rect.top / scrollable));
    };

    const tick = () => {
      readScroll();
      currentP += (targetP - currentP) * 0.1;
      if (Math.abs(targetP - currentP) < 0.0003) currentP = targetP;
      setProgress(currentP);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.set(0, 0.25, 6.2);

    const ambient = new THREE.AmbientLight('#f3efe6', 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff6e5', 2.6);
    keyLight.position.set(3.5, 5.2, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#dcb87c', 1.6);
    rimLight.position.set(-4.2, 2.5, -2.5);
    scene.add(rimLight);

    const statueGroup = new THREE.Group();
    scene.add(statueGroup);

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    let hestiaModel = null;
    let pillarModel = null;

    gltfLoader.load('/models/hestia-marble.glb', (gltf) => {
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const scale = 3.35 / Math.max(0.001, size.y);
      model.scale.setScalar(scale);
      model.position.set(
        -center.x * scale + 1.6,
        -center.y * scale - 0.15,
        -center.z * scale
      );
      hestiaModel = model;
      statueGroup.add(model);
    });

    gltfLoader.load('/models/pillar-marble.glb', (gltf) => {
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const scale = 3.75 / Math.max(0.001, size.y);
      model.scale.setScalar(scale);
      model.position.set(
        -center.x * scale - 2.65,
        -center.y * scale - 0.35,
        -center.z * scale - 1.45
      );
      pillarModel = model;
      statueGroup.add(model);
    });

    const clouds = [
      { url: '/data/sketch-points.bin', x: 1.4, color: '#3f3b33', mesh: null, mat: null, range: [0.16, 0.26, 0.42, 0.52] },
      { url: '/data/landscape-points.bin', x: -1.4, color: '#57534a', mesh: null, mat: null, range: [0.44, 0.54, 0.70, 0.80] },
      { url: '/data/amenities-points.bin', x: 1.4, color: '#885e24', mesh: null, mat: null, range: [0.72, 0.82, 0.94, 1.02] },
    ];

    clouds.forEach((c) => {
      fetch(c.url)
        .then((r) => r.arrayBuffer())
        .then((buf) => {
          const geo = parseMrrpPoints(buf);
          const mat = createParticleMaterial(c.color);
          const pts = new THREE.Points(geo, mat);
          pts.position.set(c.x, 0.08, 0.25);
          c.mesh = pts;
          c.mat = mat;
          scene.add(pts);
        })
        .catch(() => {});
    });

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMouseMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    let smoothP = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      const el = containerRef.current;
      let targetP = 0;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        targetP = Math.min(1, Math.max(0, -rect.top / scrollable));
      }
      smoothP += (targetP - smoothP) * 0.09;
      const p = smoothP;

      if (bgRef.current) {
        const scale = 1.16 - p * 0.08;
        const ty = -p * 6;
        bgRef.current.style.transform = `scale(${scale}) translate3d(${mouse.x * -10}px, ${ty}%, 0)`;
        bgRef.current.style.opacity = String(Math.max(0.14, 1 - p * 0.88));
      }

      if (hestiaModel) {
        const statueFade = Math.max(0, 1 - p * 3.8);
        hestiaModel.visible = statueFade > 0.01;
        hestiaModel.rotation.y = -0.22 + p * 2.4 + mouse.x * 0.14;
        hestiaModel.position.y = -1.7 + p * 1.45;
        hestiaModel.position.x = 1.6 + p * 1.9;
        hestiaModel.traverse((child) => {
          if (child.isMesh && child.material) {
            child.material.transparent = true;
            child.material.opacity = statueFade;
          }
        });
      }

      if (pillarModel) {
        const pillarFade = Math.max(0, 1 - p * 2.4);
        pillarModel.visible = pillarFade > 0.01;
        pillarModel.rotation.y = p * 0.9 + mouse.x * 0.08;
        pillarModel.position.y = -1.85 + p * 0.85;
        pillarModel.traverse((child) => {
          if (child.isMesh && child.material) {
            child.material.transparent = true;
            child.material.opacity = pillarFade * 0.72;
          }
        });
      }

      clouds.forEach((c) => {
        if (!c.mat || !c.mesh) return;
        const [a, b, d, e] = c.range;
        const focus = plateauCurve(p, a, b, d, e);
        c.mat.uniforms.uTime.value = t;
        c.mat.uniforms.uScatter.value = (1 - focus) * 1.15;
        c.mat.uniforms.uOpacity.value = focus * 0.55;
        c.mesh.visible = focus > 0.01;
        c.mesh.rotation.y = mouse.x * 0.04;
        c.mesh.rotation.x = -mouse.y * 0.03;
      });

      camera.position.x = mouse.x * 0.12;
      camera.position.y = 0.25 - mouse.y * 0.08;
      camera.lookAt(0, 0.1, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      dracoLoader.dispose();
      renderer.dispose();
    };
  }, []);

  const p1 = Math.max(0, 1 - progress / 0.18);
  const p2 = plateauCurve(progress, 0.16, 0.26, 0.42, 0.52);
  const p3 = plateauCurve(progress, 0.44, 0.54, 0.70, 0.80);
  const p4 = plateauCurve(progress, 0.72, 0.82, 0.94, 1.02);

  const inHero = progress < 0.995;

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#fefefe]"
      style={{ height: '3520px' }}
    >
      {/* Fixed 3-Layer 3D & Colonnade Stage */}
      <div
        className={`fixed inset-0 pointer-events-none transition-opacity duration-500 ${
          inHero ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ zIndex: 1 }}
      >
        <div className="absolute inset-0 overflow-hidden bg-[#f3efe6]">
          <img
            ref={bgRef}
            src="/images/optimized/hero-hall-1440.webp"
            alt=""
            className="h-full w-full object-cover object-center will-change-transform"
          />
          <div className="absolute inset-0 bg-[#fefefe]/36" />
        </div>

        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          style={{ zIndex: 1 }}
        />

        <div
          className="absolute bottom-0 left-0 right-0 h-[34%]"
          style={{
            zIndex: 2,
            background:
              'linear-gradient(to top, #fefefe 0%, rgba(254,254,254,0.85) 38%, rgba(254,254,254,0) 100%)',
          }}
        />
      </div>

      {/* Sticky Foreground Narrative Phases */}
      <div className="sticky top-0 h-screen w-full overflow-hidden z-10 pointer-events-none">
        {/* Phase 1: Hero Title */}
        <div
          className="absolute inset-0 flex flex-col justify-center px-6 sm:px-14 lg:px-20 pt-16"
          style={{ opacity: p1, transform: `translateY(${(1 - p1) * -28}px)` }}
        >
          <div className="max-w-2xl">
            <p className="mrq-eyebrow mb-4">An AMX Group Project</p>
            <h1 className="font-serif text-6xl sm:text-8xl lg:text-[6.2rem] font-light tracking-[0.04em] text-[#c69b57] leading-[0.94] mb-5">
              AMX GROUP
            </h1>
            <div className="w-20 h-px bg-[#c69b57] mb-5" />
            <p className="font-serif text-2xl sm:text-3xl italic font-light text-[#3f3b33] mb-3">
              Majestic. Mesmerising. Marvellous.
            </p>
            <p className="text-sm sm:text-base text-[#57534a] max-w-md leading-relaxed">
              An ode to the Greek art of living, raised on Sector 126, Airport
              Road, Mohali.
            </p>
          </div>

          <div className="absolute bottom-10 left-6 sm:left-14 lg:left-20 flex flex-col items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.32em] text-[#885e24] [writing-mode:vertical-rl]">
              SCROLL
            </span>
            <div className="w-px h-14 bg-gradient-to-b from-[#c69b57] to-transparent animate-pulse" />
          </div>
        </div>

        {/* Phase 2: THE RESIDENCES (Left Text, Right Drawn Architectural Painting — No Photo) */}
        <div
          className="absolute inset-0 flex flex-col lg:flex-row items-center justify-center lg:justify-between px-6 sm:px-14 lg:px-20 gap-8 pt-14"
          style={{ opacity: p2 }}
        >
          <div className="max-w-lg bg-[#fefefe]/75 backdrop-blur-[2px] p-4 sm:p-0 sm:bg-transparent sm:backdrop-blur-none">
            <p className="mrq-eyebrow mb-3">The Residences</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-light text-[#3f3b33] leading-[1.05] mb-5">
              True Luxury, Sculpted With Soul
            </h2>
            <div className="w-16 h-px bg-[#c69b57] mb-5" />
            <p className="text-sm sm:text-base text-[#57534a] leading-relaxed">
              Five residence typologies, each drawn around light, proportion and
              the long view — where classical order meets the way you live now.
            </p>
          </div>

          <div className="w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[540px]">
            <ResidencesPainting />
          </div>
        </div>

        {/* Phase 3: THE LANDSCAPING (Left Drawn Courtyard Painting — No Photo, Right Text) */}
        <div
          className="absolute inset-0 flex flex-col-reverse lg:flex-row items-center justify-center lg:justify-between px-6 sm:px-14 lg:px-20 gap-8 pt-14"
          style={{ opacity: p3 }}
        >
          <div className="w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[540px]">
            <LandscapingPainting />
          </div>

          <div className="max-w-lg text-left lg:text-right bg-[#fefefe]/75 backdrop-blur-[2px] p-4 sm:p-0 sm:bg-transparent sm:backdrop-blur-none">
            <p className="mrq-eyebrow mb-3">The Landscaping</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.1rem] font-light text-[#3f3b33] leading-[1.08] mb-5">
              Every blade of grass every ripple of water a composition crafted
              with devotion.
            </h2>
            <div className="w-16 h-px bg-[#c69b57] mb-5 lg:ml-auto" />
            <p className="text-sm sm:text-base text-[#57534a] leading-relaxed">
              Courtyards, water and planting set out as one continuous garden —
              so the ground floor of the address is landscape, not car park.
            </p>
          </div>
        </div>

        {/* Phase 4: THE AMENITIES (Left Text, Right Drawn Colonnade Painting — No Photo) */}
        <div
          className="absolute inset-0 flex flex-col lg:flex-row items-center justify-center lg:justify-between px-6 sm:px-14 lg:px-20 gap-8 pt-14"
          style={{ opacity: p4 }}
        >
          <div className="max-w-lg bg-[#fefefe]/75 backdrop-blur-[2px] p-4 sm:p-0 sm:bg-transparent sm:backdrop-blur-none">
            <p className="mrq-eyebrow mb-3">The Amenities</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.1rem] font-light text-[#3f3b33] leading-[1.08] mb-5">
              A world unto itself, to indulge in, admire and embrace; slowly,
              deliberately, beautifully.
            </h2>
            <div className="w-16 h-px bg-[#c69b57] mb-5" />
            <p className="text-sm sm:text-base text-[#57534a] leading-relaxed">
              Lounges, decks and shaded terraces that carry the same detail as
              the homes — built to be lived in daily, not toured once.
            </p>
          </div>

          <div className="w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[540px]">
            <AmenitiesPainting />
          </div>
        </div>
      </div>
    </section>
  );
}
