"use client";

import React, { useEffect, useRef, useState } from "react";
import { useMotion } from "./MotionContext";

interface InkPoint {
  x: number;
  y: number;
  t: number;
  width: number;
  accent: boolean;
  breakStroke: boolean;
}

const FADE_DURATION_MS = 420;

export function InkTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { motionEnabled } = useMotion();
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setFinePointer(mq.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setFinePointer(e.matches);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!finePointer || !motionEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = 1;
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let rafId = 0;
    let inkColor = "#111111";
    let accentColor = "#C83E2B";
    let lastWidth = 2.6;
    const points: InkPoint[] = [];

    const syncThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      inkColor = styles.getPropertyValue("--ink-primary").trim() || "#111111";
      accentColor =
        styles.getPropertyValue("--accent-vermilion").trim() || "#C83E2B";
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(vw * dpr));
      canvas.height = Math.max(1, Math.floor(vh * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncThemeColors();
    resize();

    const draw = (now: number) => {
      // Prune expired ink points older than 420ms
      while (points.length > 0 && now - points[0].t > FADE_DURATION_MS) {
        points.shift();
      }

      ctx.clearRect(0, 0, vw, vh);

      if (points.length < 2) {
        rafId = 0;
        return;
      }

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        if (p1.breakStroke) continue;

        const age = now - p1.t;
        const life = Math.max(0, 1 - age / FADE_DURATION_MS);
        if (life <= 0) continue;

        const midX = (p0.x + p1.x) * 0.5;
        const midY = (p0.y + p1.y) * 0.5;
        const prevMidX = i > 1 && !p0.breakStroke ? (points[i - 2].x + p0.x) * 0.5 : p0.x;
        const prevMidY = i > 1 && !p0.breakStroke ? (points[i - 2].y + p0.y) * 0.5 : p0.y;

        ctx.beginPath();
        ctx.moveTo(prevMidX, prevMidY);
        ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);
        ctx.strokeStyle = p1.accent ? accentColor : inkColor;
        ctx.globalAlpha = life * life * 0.72;
        ctx.lineWidth = Math.max(0.45, p1.width * (0.35 + 0.65 * life));
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(draw);
    };

    const scheduleDraw = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }

      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;
      const prev = points[points.length - 1];

      let breakStroke = false;
      let width = 2.8;

      if (prev) {
        const dist = Math.hypot(x - prev.x, y - prev.y);
        if (dist < 1.5) return;

        const dt = Math.max(1, now - prev.t);
        if (dist > 160 || dt > 120) {
          breakStroke = true;
          width = 2.4;
        } else {
          // Calligraphic velocity taper: thick on slow drags, razor-thin on fast flicks
          const speed = dist / dt;
          const targetWidth = Math.max(
            0.85,
            Math.min(5.2, 5.2 - Math.min(speed, 2.5) * 1.74)
          );
          width = lastWidth * 0.45 + targetWidth * 0.55;
        }
      }

      lastWidth = width;

      const targetEl = e.target as HTMLElement | null;
      const isAccentSurface = Boolean(
        targetEl?.closest("[data-cursor], a, button, #contact, footer")
      );

      points.push({
        x,
        y,
        t: now,
        width,
        accent: isAccentSurface,
        breakStroke,
      });

      if (points.length > 140) {
        points.shift();
      }

      scheduleDraw();
    };

    const themeObserver = new MutationObserver(() => {
      syncThemeColors();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      themeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", resize);
    };
  }, [finePointer, motionEnabled]);

  if (!finePointer || !motionEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[65] h-full w-full"
    />
  );
}
