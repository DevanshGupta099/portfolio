"use client";

import React, { useEffect, useRef, useState } from "react";
import { useMotion } from "./MotionContext";
import { subscribeTheme } from "@/lib/theme";

interface TrailPoint {
  x: number;
  y: number;
  t: number;
  breakStroke: boolean;
}

const MAX_POINTS = 60;
const LIFE_MS = 420;

export function InkTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { motionEnabled } = useMotion();
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setFinePointer(mq.matches);

    const onChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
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
    let inkColor = "#0a0a0a";
    const points: TrailPoint[] = [];

    const syncInk = () => {
      const val = getComputedStyle(document.documentElement)
        .getPropertyValue("--ink")
        .trim();
      if (val) inkColor = val;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(vw * dpr));
      canvas.height = Math.max(1, Math.floor(vh * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncInk();
    resize();

    const draw = (now: number) => {
      while (points.length > 0 && now - points[0].t > LIFE_MS) {
        points.shift();
      }

      ctx.clearRect(0, 0, vw, vh);

      if (points.length < 2) {
        rafId = 0;
        return;
      }

      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = inkColor;

      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        if (p1.breakStroke) continue;

        const age = (now - p1.t) / LIFE_MS;
        const life = Math.max(0, 1 - age);
        if (life <= 0) continue;

        const dist = Math.hypot(p1.x - p0.x, p1.y - p0.y);
        const width = Math.max(0.5, life * (9 - 0.11 * Math.min(dist, 60)));

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.globalAlpha = 0.5 * life;
        ctx.lineWidth = width;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(draw);
    };

    const ensureLoop = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }

      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;
      const prev = points[points.length - 1];

      let breakStroke = false;
      if (prev) {
        const dist = Math.hypot(x - prev.x, y - prev.y);
        if (dist < 1.5) return;
        if (dist > 180 || now - prev.t > 140) {
          breakStroke = true;
        }
      }

      points.push({ x, y, t: now, breakStroke });
      if (points.length > MAX_POINTS) {
        points.shift();
      }

      ensureLoop();
    };

    const unsubTheme = subscribeTheme(() => {
      window.requestAnimationFrame(syncInk);
    });

    const themeObserver = new MutationObserver(syncInk);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      unsubTheme();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
    };
  }, [finePointer, motionEnabled]);

  if (!finePointer || !motionEnabled) return null;

  return <canvas ref={canvasRef} aria-hidden="true" className="ink-trail" />;
}
