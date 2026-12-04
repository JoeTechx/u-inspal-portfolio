"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface BreezePortraitProps {
  src: string;
  alt: string;
  className?: string;
}

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision highp float;

  varying vec2 v_uv;
  uniform sampler2D u_tex;
  uniform float u_time;
  uniform float u_canvasAspect;
  uniform float u_imageAspect;
  uniform vec2 u_mouse;
  uniform float u_hover;
  uniform float u_reduceMotion;

  vec2 coverUv(vec2 uv, float canvasAspect, float imageAspect) {
    // Flip Y for image coordinates (0 top, 1 bottom)
    vec2 fuv = vec2(uv.x, 1.0 - uv.y);
    if (canvasAspect > imageAspect) {
      float scale = imageAspect / canvasAspect;
      fuv.y = (fuv.y - 0.5) * scale + 0.5;
    } else {
      float scale = canvasAspect / imageAspect;
      fuv.x = (fuv.x - 0.5) * scale + 0.5;
    }
    return fuv;
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec2 uv = coverUv(v_uv, u_canvasAspect, u_imageAspect);

    if (u_reduceMotion > 0.5) {
      gl_FragColor = texture2D(u_tex, clamp(uv, 0.001, 0.999));
      return;
    }

    // Protect the facial profile on the right-middle while letting the hood,
    // draping folds, back circuit lines, and shoulder circuits billow freely.
    float distFace = length((uv - vec2(0.67, 0.43)) * vec2(1.45, 1.15));
    float faceProtect = smoothstep(0.09, 0.30, distFace);

    // Stronger breeze motion toward the back of the hoodie (left side) and lower drapes
    float backHoodWeight = smoothstep(0.78, 0.22, uv.x);
    float shoulderWeight = smoothstep(0.56, 0.88, uv.y) * 0.65;
    float crownWeight = smoothstep(0.36, 0.12, uv.y) * smoothstep(0.75, 0.32, uv.x) * 0.7;
    float breezeMask = clamp((backHoodWeight * 0.9 + shoulderWeight + crownWeight) * faceProtect + 0.12, 0.08, 1.15);

    // Organic wind gust envelope
    float gust = 0.82 + 0.28 * sin(u_time * 0.95) + 0.14 * sin(u_time * 2.15 + 1.2);

    // Multi-frequency breeze waves flowing right-to-left across the hoodie & circuits
    float w1 = sin(uv.y * 6.2 - u_time * 2.0 + uv.x * 3.8);
    float w2 = cos(uv.y * 12.5 - u_time * 3.25 + sin(uv.x * 7.5 + u_time * 1.4));
    float w3 = sin(uv.y * 21.0 - u_time * 4.4 + uv.x * 10.0) * 0.35;

    float waveX = (w1 * 0.55 + w2 * 0.32 + w3 * 0.18) * gust;
    float waveY = (cos(uv.x * 7.0 + u_time * 1.7 + uv.y * 4.0) * 0.65 + sin(uv.y * 10.0 - u_time * 2.6) * 0.35) * gust;

    // Interactive pointer gust
    vec2 mUv = vec2(u_mouse.x, 1.0 - u_mouse.y);
    float mDist = length(uv - mUv);
    float pointerRipple = exp(-mDist * 6.0) * sin(mDist * 26.0 - u_time * 6.5) * u_hover;

    vec2 offset = vec2(
      waveX * 0.0175 * breezeMask + pointerRipple * 0.012,
      waveY * 0.0115 * breezeMask + pointerRipple * 0.008
    );

    // Subtle overall breathing sway for the entire silhouette
    offset.x += sin(u_time * 1.15) * 0.0028 * (1.0 - uv.y * 0.3);
    offset.y += cos(u_time * 0.9) * 0.0022;

    vec2 sampleUv = clamp(uv + offset, 0.002, 0.998);
    vec4 col = texture2D(u_tex, sampleUv);

    // Subtle chromatic breeze shimmer along the white circuit edges
    float lum = dot(col.rgb, vec3(0.299, 0.587, 0.114));
    float lineMask = smoothstep(0.42, 0.88, lum);

    // Traveling circuit energy waves pulsing through the back of the hoodie & shoulder
    float circuitArea = smoothstep(0.72, 0.24, uv.x) + smoothstep(0.62, 0.85, uv.y) * 0.6;
    float pulse1 = smoothstep(0.55, 1.0, sin(uv.x * 12.0 + uv.y * 5.0 + u_time * 3.1));
    float pulse2 = smoothstep(0.65, 1.0, cos(uv.y * 16.0 - u_time * 3.8 - uv.x * 7.0));
    float circuitGlow = lineMask * clamp(circuitArea, 0.15, 1.0) * (pulse1 * 0.32 + pulse2 * 0.25);

    // Subtle eye/inner glow breathing
    float eyeDist = length(uv - vec2(0.665, 0.375));
    float eyeGlow = exp(-eyeDist * 18.0) * (0.12 + 0.08 * sin(u_time * 2.4));

    vec3 finalRgb = col.rgb + vec3(circuitGlow + eyeGlow);

    // Subtle wind dust motes drifting leftward off the back of the hoodie
    vec2 particleGrid = uv * vec2(18.0, 22.0) + vec2(u_time * 1.4, -u_time * 0.22);
    vec2 cell = floor(particleGrid);
    vec2 local = fract(particleGrid) - 0.5;
    float rnd = hash21(cell);
    float mote = step(0.955, rnd) * smoothstep(0.22, 0.0, length(local));
    float moteZone = smoothstep(0.62, 0.15, uv.x) * smoothstep(0.08, 0.28, uv.y) * smoothstep(0.94, 0.72, uv.y);
    finalRgb += vec3(mote * moteZone * 0.42);

    gl_FragColor = vec4(clamp(finalRgb, 0.0, 1.0), 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function BreezePortrait({ src, alt, className = "" }: BreezePortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  const pointerRef = useRef({ x: 0.5, y: 0.5, hover: 0, targetHover: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTex = gl.getUniformLocation(program, "u_tex");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uCanvasAspect = gl.getUniformLocation(program, "u_canvasAspect");
    const uImageAspect = gl.getUniformLocation(program, "u_imageAspect");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uHover = gl.getUniformLocation(program, "u_hover");
    const uReduceMotion = gl.getUniformLocation(program, "u_reduceMotion");

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let imageAspect = 1;
    let imageLoaded = false;
    let rafId = 0;

    const img = new window.Image();
    img.src = src;
    img.onload = () => {
      imageAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      imageLoaded = true;
      setWebglReady(true);
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!imageLoaded) return;

      const p = pointerRef.current;
      p.hover += (p.targetHover - p.hover) * 0.08;

      const elapsed = (now - start) / 1000;
      const aspect = canvas.width / Math.max(1, canvas.height);

      gl.uniform1i(uTex, 0);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uCanvasAspect, aspect);
      gl.uniform1f(uImageAspect, imageAspect);
      gl.uniform2f(uMouse, p.x, p.y);
      gl.uniform1f(uHover, p.hover);
      gl.uniform1f(uReduceMotion, reduceQuery.matches ? 1 : 0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      gl.deleteTexture(texture);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [src]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current.x = (e.clientX - rect.left) / rect.width;
    pointerRef.current.y = (e.clientY - rect.top) / rect.height;
    pointerRef.current.targetHover = 1;
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetHover = 0;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative h-full w-full overflow-hidden ${className}`}
    >
      {/* Instant SSR / fallback image underneath */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 420px"
        priority
        className={`object-cover grayscale contrast-110 transition-opacity duration-500 ${
          webglReady ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Live WebGL breeze-displacement + flowing circuit glow canvas */}
      <canvas
        ref={canvasRef}
        aria-label={alt}
        className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
          webglReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
