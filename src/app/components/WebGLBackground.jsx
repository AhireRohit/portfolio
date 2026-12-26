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

    float t = uTime * 0.045;
    float n1 = snoise(p * 0.95 + vec2(t, -t * 0.5));
    float field = smoothstep(-0.4, 0.95, n1);

    // Subtle, calm studio dark background with restrained cool warmth
    vec3 base = vec3(0.039, 0.043, 0.055);
    vec3 tint = vec3(0.08, 0.13, 0.24);
    vec3 warm = vec3(0.14, 0.12, 0.09);

    vec3 col = base;
    col += tint * field * 0.35;
    col += warm * smoothstep(0.55, 1.0, 1.0 - uv.y) * 0.22;

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Calm, low-intensity ambient backdrop.
 * Capped at DPR 1.0, pauses when tab is hidden or reduced motion is enabled.
 */
export default function WebGLBackground({ reducedMotion }) {
  const glContainerRef = useRef(null);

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
        powerPreference: 'low-power',
      });
      renderer.setPixelRatio(1);
      renderer.setSize(window.innerWidth, window.innerHeight);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      uniforms = {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      };

      geo = new THREE.PlaneGeometry(2, 2);
      mat = new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, uniforms });
      scene.add(new THREE.Mesh(geo, mat));
    } catch {
      return;
    }

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
      if (reducedMotion) renderer.render(scene, camera);
    };
    window.addEventListener('resize', resize, { passive: true });

    const start = performance.now();
    const renderFrame = (now) => {
      if (disposed) return;
      uniforms.uTime.value = reducedMotion ? 1.5 : (now - start) / 1000;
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
