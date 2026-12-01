"use client";

import React, { useEffect, useRef } from "react";
import { useMotion } from "./MotionContext";

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_mouseStr;
uniform float u_scrollVelocity;
uniform vec3 u_ink;
uniform float u_cell;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float amp = 0.5;
  float sum = 0.0;
  for (int i = 0; i < 5; i++) {
    sum += amp * noise(p);
    p = p * 2.02 + vec2(17.3, 9.1);
    amp *= 0.5;
  }
  return sum;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float asp = u_res.x / max(u_res.y, 1.0);

  // 1. Subtle archival paper tooth & grain
  float grain = hash(frag * 0.72 + fract(u_time * 0.04)) * 0.045;
  float fiber = max(0.0, (noise(frag * vec2(0.035, 0.14)) - 0.5) * 0.032);

  // 2. Rotated manga halftone screen-tone lattice (~30 deg print angle)
  float ang = 0.5236;
  float cs = cos(ang);
  float sn = sin(ang);
  vec2 grid = vec2(cs * frag.x - sn * frag.y, sn * frag.x + cs * frag.y) / max(u_cell, 2.0);
  vec2 cell = floor(grid) + 0.5;
  vec2 cellPx = vec2(cs * cell.x + sn * cell.y, -sn * cell.x + cs * cell.y) * u_cell;
  vec2 cellUv = cellPx / u_res;

  // 3. Subtle cursor ink-bloom UV warp & radial density bloom
  vec2 mouseDelta = (cellPx - u_mouse) / max(u_res.y, 1.0);
  float mouseDist = length(mouseDelta);
  float scrollBoost = clamp(abs(u_scrollVelocity) * 0.02, 0.0, 0.35);
  float bloomFalloff = exp(-mouseDist * mouseDist * 26.0);
  float bloomNoise = noise(cellUv * 9.0 - vec2(u_time * 0.28, -u_time * 0.18));
  float inkBloom = bloomFalloff * (0.65 + 0.55 * bloomNoise) * (u_mouseStr * 0.92 + scrollBoost * 0.4);
  float inkRipple = exp(-pow(mouseDist - (0.09 + scrollBoost * 0.12), 2.0) * 130.0) * (sin(mouseDist * 24.0 - u_time * 3.2) * 0.5 + 0.5) * (u_mouseStr * 0.32 + scrollBoost);
  vec2 bloomWarp = normalize(mouseDelta + vec2(0.0001)) * bloomFalloff * u_mouseStr * 0.035;

  // 4. 5-octave FBM cloud masked to top-right quadrant & behind right-side hero character
  vec2 drift = vec2(u_time * 0.016, u_time * 0.007 + u_scrollVelocity * 0.0016);
  vec2 p = vec2(cellUv.x * asp, cellUv.y) * 1.45 + drift + bloomWarp;
  float warp = fbm(p * 1.35 - vec2(u_time * 0.012, 0.0));
  float inkCloud = fbm(p + warp * 1.15);

  float leftSafeMask = smoothstep(0.18, 0.58, cellUv.x);
  float topSafeFade = 1.0 - smoothstep(0.76, 0.96, cellUv.y) * 0.65;
  float topRightQuadrant = smoothstep(0.28, 0.92, cellUv.x * 0.72 + cellUv.y * 0.48);
  vec2 charDist = (cellUv - vec2(0.76, 0.34)) * vec2(1.45, 1.18);
  float charPocket = exp(-dot(charDist, charDist) * 2.5);
  float regionMask = clamp(max(topRightQuadrant * 0.95, charPocket * 1.08) * leftSafeMask * topSafeFade, 0.0, 1.0);

  float cloudDensity = smoothstep(0.33, 0.77, inkCloud) * regionMask;
  float density = clamp(cloudDensity + inkBloom + inkRipple, 0.0, 1.0);

  float dotRadius = sqrt(density) * 0.62;
  float distToCenter = length(grid - cell);
  float aa = 1.25 / max(u_cell, 2.0);
  float halftone = (1.0 - smoothstep(dotRadius - aa, dotRadius + aa, distToCenter)) * step(0.018, density);

  float alpha = clamp(halftone * 0.56 + grain + fiber, 0.0, 0.62);
  gl_FragColor = vec4(u_ink * alpha, alpha);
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

function parseHexInk(rawValue: string): [number, number, number] {
  const cleaned = rawValue.trim();
  const hex = cleaned.startsWith("#") ? cleaned.slice(1) : "111111";
  const normalized =
    hex.length === 3 ? hex.replace(/(.)/g, "$1$1") : hex.padEnd(6, "1");
  const num = Number.parseInt(normalized.slice(0, 6), 16);
  if (Number.isNaN(num)) return [0.067, 0.067, 0.067];
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

export function WebGLCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { motionEnabled } = useMotion();
  const motionRef = useRef<boolean>(motionEnabled);

  useEffect(() => {
    motionRef.current = motionEnabled;
  }, [motionEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = (canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      powerPreference: "low-power",
    }) ??
      canvas.getContext("webgl", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        powerPreference: "low-power",
      })) as WebGLRenderingContext | null;

    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();

    if (!vs || !fs || !program) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      if (program) gl.deleteProgram(program);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    gl.useProgram(program);

    // Full-screen triangle covering clip space
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uMouseStr = gl.getUniformLocation(program, "u_mouseStr");
    const uScrollVelocity = gl.getUniformLocation(program, "u_scrollVelocity");
    const uInk = gl.getUniformLocation(program, "u_ink");
    const uCell = gl.getUniformLocation(program, "u_cell");

    let dpr = 1;

    const syncInkColor = () => {
      const cssInk = getComputedStyle(document.documentElement).getPropertyValue(
        "--ink-primary"
      );
      const [r, g, b] = parseHexInk(cssInk || "#111111");
      gl.uniform3f(uInk, r, g, b);
    };

    const resize = () => {
      const narrow = window.innerWidth < 768;
      dpr = Math.min(window.devicePixelRatio || 1, narrow ? 1.5 : 1.75);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uCell, (narrow ? 7.2 : 8.8) * dpr);
    };

    syncInkColor();
    resize();

    const pointer = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      str: 0,
      tstr: 0,
    };

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) * dpr;
      pointer.ty = (rect.height - (e.clientY - rect.top)) * dpr;
      if (pointer.x < -9000) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.tstr = 0.85;
    };

    const handlePointerLeave = () => {
      pointer.tstr = 0;
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollVelocity = Math.max(-40, Math.min(40, scrollVelocity + delta * 0.25));
    };

    let rafId = 0;
    let lastDraw = 0;
    const startTime = performance.now();

    const drawFrame = (now: number, animated: boolean) => {
      if (animated) {
        pointer.x += (pointer.tx - pointer.x) * 0.085;
        pointer.y += (pointer.ty - pointer.y) * 0.085;
        pointer.str += (pointer.tstr - pointer.str) * 0.06;
        scrollVelocity *= 0.9;
      } else {
        pointer.str = 0;
        scrollVelocity = 0;
      }

      gl.uniform1f(uTime, (now - startTime) / 1000 + 12.0);
      gl.uniform2f(uMouse, pointer.x, pointer.y);
      gl.uniform1f(uMouseStr, pointer.str);
      gl.uniform1f(uScrollVelocity, scrollVelocity);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      if (!motionRef.current || document.hidden) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);
      if (now - lastDraw < 32) return;
      lastDraw = now;
      drawFrame(now, true);
    };

    const startLoop = () => {
      if (!rafId && motionRef.current && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleVisibility = () => {
      if (document.hidden || !motionRef.current) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!motionRef.current) {
        drawFrame(performance.now(), false);
      }
    });
    resizeObserver.observe(canvas);

    const themeObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === "data-theme") {
          syncInkColor();
          if (!motionRef.current) {
            drawFrame(performance.now(), false);
          }
        } else if (m.attributeName === "data-motion") {
          if (motionRef.current && !document.hidden) {
            startLoop();
          } else {
            stopLoop();
            drawFrame(performance.now(), false);
          }
        }
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-motion"],
    });

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    if (motionRef.current && !document.hidden) {
      startLoop();
    } else {
      drawFrame(performance.now(), false);
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-55"
    />
  );
}
