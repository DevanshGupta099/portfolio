"use client";

import React, { useEffect, useRef } from "react";
import { useMotion } from "./MotionContext";
import { parseCssHexRgb, subscribeTheme } from "@/lib/theme";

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
  vec2 uv = frag / max(u_res, vec2(1.0));
  float asp = u_res.x / max(u_res.y, 1.0);

  // 1. Rotated 0.44 rad manga halftone screen lattice
  float ang = 0.44;
  float cs = cos(ang);
  float sn = sin(ang);
  vec2 grid = vec2(cs * frag.x - sn * frag.y, sn * frag.x + cs * frag.y) / max(u_cell, 2.0);
  vec2 cell = floor(grid) + 0.5;
  vec2 cellPx = vec2(cs * cell.x + sn * cell.y, -sn * cell.x + cs * cell.y) * u_cell;
  vec2 cellUv = cellPx / max(u_res, vec2(1.0));

  // 2. Pointer ink-bloom falloff exp(-md*md*46)
  vec2 mouseDelta = (cellPx - u_mouse) / max(u_res.y, 1.0);
  float md = length(mouseDelta);
  float bloom = exp(-md * md * 46.0) * u_mouseStr * 0.85;

  // 3. Tight upper-right 5-octave FBM comic halftone cluster
  // Desktop: tucked crisply in upper-right corner (never clouding topbar nav links)
  // Portrait mobile: clearly anchored behind the upper-right hero character
  vec2 drift = vec2(u_time * 0.014, u_time * 0.007);
  vec2 p = vec2(cellUv.x * max(asp, 0.85), cellUv.y) * 1.85 + drift;
  float warp = fbm(p * 1.35 - vec2(u_time * 0.012, 0.0));
  float cloud = fbm(p + warp * 1.05);

  float isNarrow = 1.0 - smoothstep(0.75, 1.05, asp);
  float mDesktop =
    smoothstep(0.66, 0.96, cellUv.x) *
    smoothstep(0.58, 0.94, cellUv.y) *
    (1.0 - smoothstep(0.93, 1.0, cellUv.y) * 0.2);
  float mMobile =
    smoothstep(0.28, 0.92, cellUv.x) *
    smoothstep(0.62, 0.94, cellUv.y);
  float mCorner = mix(mDesktop, mMobile, isNarrow);

  float cornerBoost = mix(
    smoothstep(0.76, 0.98, cellUv.x) * smoothstep(0.72, 0.96, cellUv.y) * 0.52,
    smoothstep(0.45, 0.95, cellUv.x) * smoothstep(0.70, 0.95, cellUv.y) * 0.58,
    isNarrow
  );

  float density = clamp(
    smoothstep(0.32, 0.72, cloud) * mCorner + cornerBoost + bloom,
    0.0,
    1.0
  );

  float dotR = sqrt(density) * 0.56;
  float distToCenter = length(grid - cell);
  float aa = 1.15 / max(u_cell, 2.0);
  float halftone =
    (1.0 - smoothstep(dotR - aa, dotR + aa, distToCenter)) *
    step(0.035, density);

  // 4. Crisp horizontal manga wind streaks drifting across upper-right sky
  float bandY = uv.y * 44.0;
  float rowId = floor(bandY);
  float rowFrac = fract(bandY);
  float streakSeed = hash(vec2(rowId, 7.13));
  float speed = 0.25 + streakSeed * 0.42;
  float seg = fract(uv.x * (0.45 + streakSeed * 0.9) - u_time * speed + streakSeed * 11.0);
  float streakLen = smoothstep(0.0, 0.08, seg) * (1.0 - smoothstep(0.16, 0.38, seg));
  float streakThin = smoothstep(0.42, 0.5, rowFrac) * (1.0 - smoothstep(0.5, 0.58, rowFrac));
  float streakEnable = step(0.72, streakSeed);
  float windMask = smoothstep(0.58, 0.95, uv.x) * smoothstep(0.50, 0.88, uv.y);
  float windLine = streakLen * streakThin * streakEnable * windMask * 0.45;

  float alpha = clamp(halftone * 0.8 + windLine * 0.22, 0.0, 0.84);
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
    const uInk = gl.getUniformLocation(program, "u_ink");
    const uCell = gl.getUniformLocation(program, "u_cell");

    let dpr = 1;
    let isInView = true;

    const syncInkColor = () => {
      const cssInk = getComputedStyle(document.documentElement).getPropertyValue(
        "--ink"
      );
      const [r, g, b] = parseCssHexRgb(cssInk || "#0a0a0a");
      gl.uniform3f(uInk, r, g, b);
    };

    const resize = () => {
      const narrow = window.innerWidth < 768;
      dpr = Math.min(window.devicePixelRatio || 1, narrow ? 1.5 : 2);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uCell, (narrow ? 7.0 : 9.0) * dpr);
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

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        pointer.tstr = 0;
        return;
      }
      pointer.tx = (e.clientX - rect.left) * dpr;
      pointer.ty = (rect.height - (e.clientY - rect.top)) * dpr;
      if (pointer.x < -9000) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.tstr = 0.9;
    };

    const handlePointerLeave = () => {
      pointer.tstr = 0;
    };

    let rafId = 0;
    let lastDraw = 0;
    const startTime = performance.now();

    const drawFrame = (now: number, animated: boolean) => {
      if (animated) {
        pointer.x += (pointer.tx - pointer.x) * 0.085;
        pointer.y += (pointer.ty - pointer.y) * 0.085;
        pointer.str += (pointer.tstr - pointer.str) * 0.06;
      } else {
        pointer.str = 0;
      }

      gl.uniform1f(uTime, animated ? (now - startTime) / 1000 + 8.0 : 8.0);
      gl.uniform2f(uMouse, pointer.x, pointer.y);
      gl.uniform1f(uMouseStr, pointer.str);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      if (!motionRef.current || !isInView || document.hidden) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);
      if (now - lastDraw < 32) return;
      lastDraw = now;
      drawFrame(now, true);
    };

    const startLoop = () => {
      if (!rafId && motionRef.current && isInView && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const syncPlayback = () => {
      if (motionRef.current && isInView && !document.hidden) {
        startLoop();
      } else {
        stopLoop();
        drawFrame(performance.now(), false);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      drawFrame(performance.now(), motionRef.current && isInView);
    });
    resizeObserver.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        isInView = Boolean(entries[0]?.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const unsubTheme = subscribeTheme(() => {
      window.requestAnimationFrame(() => {
        syncInkColor();
        drawFrame(performance.now(), motionRef.current && isInView);
      });
    });

    const attrObserver = new MutationObserver(() => {
      syncInkColor();
      syncPlayback();
    });
    attrObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-motion"],
    });

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", syncPlayback);

    syncPlayback();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      io.disconnect();
      unsubTheme();
      attrObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", syncPlayback);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="hero__canvas" />;
}
