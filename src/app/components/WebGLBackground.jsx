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
  uniform vec2 uResolution;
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

    float t = uTime * 0.09;
    float n1 = snoise(p * 1.2 + vec2(t, -t * 0.6));
    float n2 = snoise(p * 2.1 - vec2(t * 0.5, t * 0.35) + n1 * 0.45);
    float field = smoothstep(-0.6, 0.9, n1 * 0.55 + n2 * 0.45);

    vec3 base = vec3(0.031, 0.035, 0.047);
    vec3 cobalt = vec3(0.08, 0.16, 0.44);
    vec3 lime = vec3(0.42, 0.62, 0.14);
    vec3 auroraA = vec3(0.06, 0.46, 0.62);
    vec3 auroraB = vec3(0.58, 0.18, 0.50);

    vec3 c1 = mix(cobalt, auroraA, uAurora);
    vec3 c2 = mix(lime, auroraB, uAurora);

    vec3 col = base;
    col += c1 * smoothstep(0.22, 0.88, field) * 0.28;
    col += c2 * smoothstep(0.62, 1.0, n2) * 0.09;

    float vig = smoothstep(1.4, 0.2, length(p * 0.88));
    col *= mix(0.52, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Lightweight, ambient WebGL backdrop.
 * Zero pointer tracking, zero 2D particle O(n^2) loops, capped pixel ratio,
 * and pauses automatically when the tab is hidden or reduced-motion is preferred.
 */
export default function WebGLBackground({ auroraMode, reducedMotion }) {
  const glContainerRef = useRef(null);
  const auroraRef = useRef(auroraMode ? 1 : 0);

  useEffect(() => {
    auroraRef.current = auroraMode ? 1 : 0;
  }, [auroraMode]);

  useEffect(() => {
    const container = glContainerRef.current;
    if (!container) return;

    let renderer;
    let scene;
    let camera;
    let uniforms;
    let geo;
    let mat;
    let rafId;
    let disposed = false;

    try {
      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance',
      });
      // Lower pixel ratio keeps fragment shader silky at 60 FPS on high-DPI displays.
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      renderer.setSize(window.innerWidth, window.innerHeight);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      uniforms = {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uAurora: { value: auroraRef.current },
      };

      geo = new THREE.PlaneGeometry(2, 2);
      mat = new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, uniforms });
      scene.add(new THREE.Mesh(geo, mat));
    } catch {
      return;
    }

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
      if (reducedMotion) renderer.render(scene, camera);
    };
    window.addEventListener('resize', resize, { passive: true });

    const start = performance.now();
    const renderFrame = (now) => {
      if (disposed) return;
      uniforms.uTime.value = reducedMotion ? 1.2 : (now - start) / 1000;
      uniforms.uAurora.value += (auroraRef.current - uniforms.uAurora.value) * 0.06;
      renderer.render(scene, camera);
      if (!reducedMotion && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onVisibility = () => {
      cancelAnimationFrame(rafId);
      if (!document.hidden && !reducedMotion && !disposed) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      geo?.dispose();
      mat?.dispose();
      renderer?.dispose();
      container.innerHTML = '';
    };
  }, [reducedMotion]);

  return (
    <div className="bg-stage" aria-hidden="true">
      <div ref={glContainerRef} className="webgl-layer" />
    </div>
  );
}
