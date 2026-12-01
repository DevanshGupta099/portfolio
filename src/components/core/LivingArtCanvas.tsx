"use client";

import React, { useEffect, useRef, useState } from "react";
import { useMotion } from "./MotionContext";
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

  // Contain texture proportionally and anchor flush to bottom-right edge
  float scale = min(u_res.x / u_texRes.x, u_res.y / u_texRes.y);
  vec2 drawSize = u_texRes * scale;
  vec2 origin = vec2(u_res.x - drawSize.x, 0.0);
  vec2 uv = (gl_FragCoord.xy - origin) / drawSize;

  // Strictly quantized 12fps cadence ("animated on twos")
  float qTime = floor(u_time * 12.0) / 12.0;

  // Keep skyline / base anchored flush at bottom (uv.y == 0) while upper cloak billows
  float heightMask = smoothstep(0.07, 0.72, uv.y);
  float clothEdgeMask = mix(1.0, 0.36, smoothstep(0.24, 0.88, uv.x));
  float mask = heightMask * clothEdgeMask * u_amp;

  float windWave =
    sin(uv.y * 9.0 - qTime * 3.8 + uv.x * 2.8) * 0.62 +
    sin(uv.y * 16.5 - qTime * 6.4 - uv.x * 1.6) * 0.38;
  float gust = (noise(vec2(uv.y * 4.2 - qTime * 1.4, uv.x * 3.1 + qTime * 0.8)) - 0.5) * 2.0;

  vec2 disp = vec2(
    windWave * 0.011 + gust * 0.0085,
    windWave * 0.0038 - gust * 0.0028
  ) * mask;

  vec2 sampleUv = uv + disp;

  if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  gl_FragColor = texture2D(u_tex, sampleUv);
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

    gl.uniform1i(uTex, 0);

    let texWidth = 0;
    let texHeight = 0;
    let isDisposed = false;
    let isInView = true;
    let rafId = 0;
    let lastDraw = 0;
    const startTime = performance.now();
    const FRAME_MS = 1000 / 12;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uRes, width, height);
    };

    const drawFrame = (now: number, animated: boolean) => {
      if (texWidth <= 0 || texHeight <= 0) return;
      gl.uniform2f(uTexRes, texWidth, texHeight);
      gl.uniform1f(uTime, animated ? (now - startTime) / 1000 : 0.0);
      gl.uniform1f(uAmp, animated ? 1.0 : 0.0);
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

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInView = Boolean(entry?.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    const motionObserver = new MutationObserver(() => {
      syncPlayback();
    });
    motionObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });

    const handleVisibility = () => {
      syncPlayback();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      isDisposed = true;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      motionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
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
        className={cn("object-contain object-right-bottom", className)}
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
