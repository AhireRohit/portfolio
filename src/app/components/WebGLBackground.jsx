import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uScroll;
  uniform float uAurora;
  varying vec2 vUv;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);

    float dist = length(p - m);
    float ripple = exp(-dist * 3.0) * 0.25;

    float t = uTime * 0.14 + uScroll * 0.0005;
    float n1 = snoise(p * 1.45 + vec2(t, -t * 0.7) + m * 0.35);
    float n2 = snoise(p * 2.6 - vec2(t * 0.8, t * 0.5) + n1 * 0.65);
    float field = smoothstep(-0.6, 0.9, n1 * 0.55 + n2 * 0.45 + ripple);

    vec3 base = vec3(0.024, 0.026, 0.035);
    vec3 cobalt = vec3(0.09, 0.19, 0.55);
    vec3 lime = vec3(0.54, 0.78, 0.16);
    vec3 amber = vec3(0.68, 0.38, 0.12);

    vec3 auroraA = vec3(0.06, 0.55, 0.72);
    vec3 auroraB = vec3(0.75, 0.20, 0.62);
    vec3 auroraC = vec3(0.85, 0.68, 0.18);

    vec3 c1 = mix(cobalt, auroraA, uAurora);
    vec3 c2 = mix(lime, auroraB, uAurora);
    vec3 c3 = mix(amber, auroraC, uAurora);

    vec3 col = base;
    col += c1 * smoothstep(0.18, 0.85, field) * 0.42;
    col += c2 * smoothstep(0.55, 1.0, n2 + ripple * 0.8) * 0.16;
    col += c3 * smoothstep(0.62, 1.0, n1 - ripple * 0.2) * 0.11;

    float glow = exp(-dist * 2.6) * (0.14 + uAurora * 0.1);
    col += mix(vec3(0.31, 0.49, 1.0), vec3(0.78, 1.0, 0.24), uAurora) * glow;

    // Subtle film vignette + grain
    float vig = smoothstep(1.35, 0.25, length(p * 0.9));
    col *= mix(0.45, 1.0, vig);
    float grain = (fract(sin(dot(uv * uResolution, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.028;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function WebGLBackground({ auroraMode, reducedMotion }) {
  const glContainerRef = useRef(null);
  const particleCanvasRef = useRef(null);
  const auroraRef = useRef(auroraMode ? 1 : 0);

  useEffect(() => {
    auroraRef.current = auroraMode ? 1 : 0;
  }, [auroraMode]);

  useEffect(() => {
    const container = glContainerRef.current;
    const pCanvas = particleCanvasRef.current;
    if (!container || !pCanvas) return;

    let renderer;
    let scene;
    let camera;
    let uniforms;
    let rafId;
    let disposed = false;

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, px: -9999, py: -9999 };
    const onMove = (e) => {
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      const y = e.touches ? e.touches[0].clientY : e.clientY;
      pointer.tx = x / Math.max(window.innerWidth, 1);
      pointer.ty = 1.0 - y / Math.max(window.innerHeight, 1);
      pointer.px = x;
      pointer.py = y;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });

    try {
      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
      renderer.setSize(window.innerWidth, window.innerHeight);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      uniforms = {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uScroll: { value: window.scrollY || 0 },
        uAurora: { value: auroraRef.current },
      };

      const geo = new THREE.PlaneGeometry(2, 2);
      const mat = new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, uniforms });
      scene.add(new THREE.Mesh(geo, mat));
    } catch {
      // Fallback gracefully to CSS obsidian gradient if WebGL is unavailable.
    }

    // Reactive particle constellation layer
    const ctx = pCanvas.getContext('2d');
    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (renderer && uniforms) {
        renderer.setSize(w, h);
        uniforms.uResolution.value.set(w, h);
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      pCanvas.width = w * dpr;
      pCanvas.height = h * dpr;
      pCanvas.style.width = `${w}px`;
      pCanvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth < 768 ? 28 : 56;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1 + Math.random() * 1.4,
    }));

    const start = performance.now();
    const tick = (now) => {
      if (disposed) return;
      const elapsed = (now - start) / 1000;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      if (renderer && uniforms) {
        uniforms.uTime.value = reducedMotion ? 1.2 : elapsed;
        uniforms.uMouse.value.set(pointer.x, pointer.y);
        uniforms.uScroll.value = window.scrollY || 0;
        uniforms.uAurora.value += (auroraRef.current - uniforms.uAurora.value) * 0.05;
        renderer.render(scene, camera);
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const dotColor = auroraRef.current > 0.5 ? 'rgba(200,255,62,0.55)' : 'rgba(235,240,255,0.4)';
      const lineBase = auroraRef.current > 0.5 ? '200,255,62' : '115,155,255';

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        if (!reducedMotion) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          if (pt.x < 0) pt.x = w;
          if (pt.x > w) pt.x = 0;
          if (pt.y < 0) pt.y = h;
          if (pt.y > h) pt.y = 0;

          const dx = pt.x - pointer.px;
          const dy = pt.y - pointer.py;
          const d = Math.hypot(dx, dy);
          if (d < 140 && d > 1) {
            const force = (1 - d / 140) * 0.9;
            pt.x += (dx / d) * force;
            pt.y += (dy / d) * force;
          }
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const d = Math.hypot(pt.x - other.x, pt.y - other.y);
          if (d < 115) {
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(${lineBase},${(1 - d / 115) * 0.14})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('resize', resize);
      if (renderer) {
        renderer.dispose();
        container.innerHTML = '';
      }
    };
  }, [reducedMotion]);

  return (
    <div className="bg-stage" aria-hidden="true">
      <div ref={glContainerRef} className="webgl-layer" />
      <canvas ref={particleCanvasRef} className="particle-layer" />
    </div>
  );
}
