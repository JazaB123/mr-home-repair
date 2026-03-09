import { useEffect, useRef } from 'react';
import { Renderer, Camera, Geometry, Program, Mesh, Vec3, type OGLRenderingContext } from 'ogl';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface WebGLCanvasProps {
  className?: string;
}

/**
 * OGL-powered ambient particle field rendered behind the hero section.
 * Brand-yellow dots (#f6b221) float gently, adding depth without distraction.
 * Gracefully no-ops when prefers-reduced-motion is set.
 */
export function WebGLCanvas({ className = '' }: WebGLCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const container = containerRef.current;
    if (!container) return;

    // ── Renderer ──────────────────────────────────────────────────────────────
    const renderer = new Renderer({
      alpha: true,
      antialias: false,
      dpr: Math.min(window.devicePixelRatio, 2),
    });
    const gl: OGLRenderingContext = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    container.appendChild(gl.canvas as HTMLCanvasElement);

    // ── Camera ────────────────────────────────────────────────────────────────
    const camera = new Camera(gl, { fov: 60 });
    camera.position.z = 4;

    // ── Resize ────────────────────────────────────────────────────────────────
    const resize = () => {
      renderer.setSize(container.offsetWidth, container.offsetHeight);
      camera.perspective({ aspect: gl.canvas.width / gl.canvas.height });
    };
    window.addEventListener('resize', resize);
    resize();

    // ── Particle geometry ─────────────────────────────────────────────────────
    const COUNT = 120;
    const positions = new Float32Array(COUNT * 3);
    const randoms = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;

      randoms[i * 3 + 0] = Math.random();
      randoms[i * 3 + 1] = Math.random();
      randoms[i * 3 + 2] = Math.random();
    }

    const geometry = new Geometry(gl, {
      position: { size: 3, data: positions },
      random: { size: 3, data: randoms },
    });

    // ── Shaders ───────────────────────────────────────────────────────────────
    const vertex = /* glsl */ `
      attribute vec3 position;
      attribute vec3 random;

      uniform float uTime;
      uniform mat4 modelViewMatrix;
      uniform mat4 projectionMatrix;

      void main() {
        vec3 pos = position;
        pos.x += sin(uTime * 0.4 + random.x * 6.2831) * 0.25;
        pos.y += cos(uTime * 0.3 + random.y * 6.2831) * 0.25;

        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = 2.5;
      }
    `;

    const fragment = /* glsl */ `
      precision highp float;
      uniform vec3 uColor;

      void main() {
        // Soft circular point
        vec2 uv = gl_PointCoord.xy - 0.5;
        float dist = length(uv);
        if (dist > 0.5) discard;
        float alpha = (0.5 - dist) * 2.0 * 0.35;
        gl_FragColor = vec4(uColor, alpha);
      }
    `;

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new Vec3(0.965, 0.698, 0.129) }, // #f6b221
      },
      transparent: true,
      depthTest: false,
    });

    const mesh = new Mesh(gl, { mode: gl.POINTS, geometry, program });

    // ── Render loop ───────────────────────────────────────────────────────────
    let then = 0;
    const render = (now: number) => {
      rafRef.current = requestAnimationFrame(render);
      const t = now * 0.001;
      const delta = t - then;
      then = t;

      // Throttle to ~30fps for performance
      if (delta < 0.033) {
        program.uniforms.uTime.value = t;
        renderer.render({ scene: mesh, camera });
      }
    };

    rafRef.current = requestAnimationFrame(render);

    // ── Cleanup ───────────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      geometry.remove();
      program.remove();
      // Remove canvas from DOM
      if (gl.canvas.parentNode) {
        gl.canvas.parentNode.removeChild(gl.canvas);
      }
    };
  }, [prefersReduced]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}
