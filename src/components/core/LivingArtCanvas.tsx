"use client";

import React, { useEffect, useRef, useState } from "react";
import { useMotion } from "./MotionContext";
import { parseCssHexRgb, subscribeTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform sampler2D u_tex;
uniform vec2 u_res;
uniform vec2 u_texRes;
uniform float u_time;
uniform float u_amp;
uniform vec2 u_anchor;
uniform vec2 u_parallax;
uniform vec3 u_ink;

float hash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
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

void main() {
  if (u_texRes.x <= 0.0 || u_texRes.y <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // Cover fit anchored at u_anchor (e.g., 72% horizontal, bottom-aligned)
  float scale = max(u_res.x / u_texRes.x, u_res.y / u_texRes.y);
  vec2 drawSize = u_texRes * scale;
  vec2 extra = drawSize - u_res;
  vec2 origin = -extra * vec2(u_anchor.x, 1.0 - u_anchor.y);
  vec2 uv = (gl_FragCoord.xy - origin + u_parallax) / drawSize;

  // Strictly quantized 12fps manga animation cadence ("animated on twos")
  float qTime = floor(u_time * 12.0) / 12.0;

  // Keep rooftop/base anchored at bottom while cloak & ink wisps billow
  float heightMask = smoothstep(0.08, 0.72, uv.y);
  float focusMask = smoothstep(0.28, 0.96, uv.x);
  float mask = heightMask * mix(0.45, 1.0, focusMask) * u_amp;

  float windWave =
    sin(uv.y * 9.5 - qTime * 4.0 + uv.x * 3.1) * 0.62 +
    sin(uv.y * 17.0 - qTime * 6.8 - uv.x * 1.9) * 0.38;
  float gust =
    (noise(vec2(uv.y * 4.2 - qTime * 1.5, uv.x * 3.2 + qTime * 0.9)) - 0.5) * 2.0;

  vec2 disp = vec2(
    windWave * 0.0115 + gust * 0.0085,
    windWave * 0.0038 - gust * 0.0028
  ) * mask;

  vec2 sampleUv = uv + disp;

  if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec4 texel = texture2D(u_tex, sampleUv);
  float alpha = texel.a;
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

export interface LivingArtCanvasProps {
  src?: string;
  className?: string;
}

export function LivingArtCanvas({
  src = "/art/hero-character.webp",
  className,
}: LivingArtCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { motionEnabled } = useMotion();
  const motionRef = useRef<boolean>(motionEnabled);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    motionRef.current = motionEnabled;
  }, [motionEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = (canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      powerPreference: "low-power",
    }) ??
      canvas.getContext("webgl", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: true,
        powerPreference: "low-power",
      })) as WebGLRenderingContext | null;

    if (!gl) {
      setFallbackMode(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();

    if (!vs || !fs || !program) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      if (program) gl.deleteProgram(program);
      setFallbackMode(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      setFallbackMode(true);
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

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([0, 0, 0, 0])
    );

    const uTex = gl.getUniformLocation(program, "u_tex");
    const uRes = gl.getUniformLocation(program, "u_res");
    const uTexRes = gl.getUniformLocation(program, "u_texRes");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uAmp = gl.getUniformLocation(program, "u_amp");
    const uAnchor = gl.getUniformLocation(program, "u_anchor");
    const uParallax = gl.getUniformLocation(program, "u_parallax");
    const uInk = gl.getUniformLocation(program, "u_ink");

    gl.uniform1i(uTex, 0);

    let dpr = 1;
    let texWidth = 0;
    let texHeight = 0;
    let isDisposed = false;
    let isInView = true;
    let rafId = 0;
    let lastDraw = 0;
    const startTime = performance.now();
    const FRAME_MS = 1000 / 12;

    const parallax = { x: 0, y: 0, tx: 0, ty: 0 };

    const syncInk = () => {
      const cssInk = getComputedStyle(document.documentElement).getPropertyValue(
        "--ink"
      );
      const [r, g, b] = parseCssHexRgb(cssInk || "#0a0a0a");
      gl.uniform3f(uInk, r, g, b);
    };

    const resize = () => {
      const narrow = window.innerWidth < 768;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uRes, width, height);
      gl.uniform2f(uAnchor, narrow ? 0.64 : 0.72, narrow ? 0.85 : 1.0);
    };

    const drawFrame = (now: number, animated: boolean) => {
      if (texWidth <= 0 || texHeight <= 0) return;

      if (animated) {
        parallax.x += (parallax.tx - parallax.x) * 0.14;
        parallax.y += (parallax.ty - parallax.y) * 0.14;
      } else {
        parallax.x = 0;
        parallax.y = 0;
      }

      gl.uniform2f(uTexRes, texWidth, texHeight);
      gl.uniform1f(uTime, animated ? (now - startTime) / 1000 : 0.0);
      gl.uniform1f(uAmp, animated ? 1.0 : 0.0);
      gl.uniform2f(uParallax, parallax.x * dpr, parallax.y * dpr);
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
      if (!motionRef.current || !isInView || document.hidden || isDisposed) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);
      if (now - lastDraw < FRAME_MS) return;
      lastDraw = now;
      drawFrame(now, true);
    };

    const startLoop = () => {
      if (
        !rafId &&
        texWidth > 0 &&
        motionRef.current &&
        isInView &&
        !document.hidden &&
        !isDisposed
      ) {
        lastDraw = 0;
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

    const onPointerMove = (e: PointerEvent) => {
      if (window.innerWidth < 900 || !motionRef.current) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      parallax.tx = nx * 14;
      parallax.ty = -ny * 10;
    };

    syncInk();
    resize();

    const image = new Image();
    image.decoding = "async";
    image.onload = () => {
      if (isDisposed) return;
      texWidth = image.naturalWidth;
      texHeight = image.naturalHeight;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image
      );
      drawFrame(performance.now(), motionRef.current);
      syncPlayback();
    };
    image.onerror = () => {
      if (!isDisposed) setFallbackMode(true);
    };
    image.src = src;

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
        syncInk();
        drawFrame(performance.now(), motionRef.current && isInView);
      });
    });

    const attrObserver = new MutationObserver(() => {
      syncInk();
      syncPlayback();
    });
    attrObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-motion"],
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      isDisposed = true;
      stopLoop();
      resizeObserver.disconnect();
      io.disconnect();
      unsubTheme();
      attrObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", syncPlayback);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [src]);

  if (fallbackMode) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className={cn(
          "block h-full w-full object-cover object-[72%_100%]",
          className
        )}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("block h-full w-full", className)}
    />
  );
}
