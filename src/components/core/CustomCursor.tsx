"use client";

import React, { useEffect, useRef, useState } from "react";
import { useMotion } from "./MotionContext";
import { cn } from "@/lib/utils";

const DOT_LERP = 0.52;
const RING_LERP = 0.2;

type BadgeLabel = "OPEN" | "WRITE";
type SurfaceTone = "paper" | "ink" | "accent";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [visible, setVisible] = useState(false);
  const [badgeLabel, setBadgeLabel] = useState<BadgeLabel | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);
  const [surfaceTone, setSurfaceTone] = useState<SurfaceTone>("paper");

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
    if (!finePointer || !motionEnabled) {
      setVisible(false);
      setBadgeLabel(null);
      setIsInteractive(false);
      return;
    }

    let rafId = 0;
    let hasMoved = false;
    let targetX = -100;
    let targetY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastBadge: BadgeLabel | null = null;
    let lastInteractive = false;
    let lastTone: SurfaceTone = "paper";

    const applyTransforms = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
    };

    const tick = () => {
      dotX += (targetX - dotX) * DOT_LERP;
      dotY += (targetY - dotY) * DOT_LERP;
      ringX += (targetX - ringX) * RING_LERP;
      ringY += (targetY - ringY) * RING_LERP;

      const dotDelta = Math.hypot(targetX - dotX, targetY - dotY);
      const ringDelta = Math.hypot(targetX - ringX, targetY - ringY);

      if (dotDelta <= 0.08) {
        dotX = targetX;
        dotY = targetY;
      }
      if (ringDelta <= 0.08) {
        ringX = targetX;
        ringY = targetY;
      }

      applyTransforms();

      if (dotDelta > 0.08 || ringDelta > 0.08) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const resolveCursorState = (
      target: EventTarget | null
    ): { badge: BadgeLabel | null; interactive: boolean; tone: SurfaceTone } => {
      if (!(target instanceof Element)) {
        return { badge: null, interactive: false, tone: "paper" };
      }

      let tone: SurfaceTone = "paper";
      if (target.closest("#services")) {
        tone = "accent";
      } else if (target.closest("#stack, #contact, footer")) {
        tone = "ink";
      }

      // External links inside project panels keep subtle link ring scale-up
      const anchorOrBtn = target.closest("a, button, [role='button'], summary");
      const cursorHost = target.closest("[data-cursor]");
      const rawBadge = cursorHost?.getAttribute("data-cursor")?.trim().toUpperCase();

      if (
        anchorOrBtn &&
        anchorOrBtn.matches("a[target='_blank']") &&
        !anchorOrBtn.hasAttribute("data-cursor")
      ) {
        return { badge: null, interactive: true, tone };
      }

      if (rawBadge === "OPEN" || rawBadge === "WRITE") {
        return { badge: rawBadge, interactive: true, tone };
      }

      return {
        badge: null,
        interactive: Boolean(anchorOrBtn),
        tone,
      };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }

      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasMoved) {
        hasMoved = true;
        dotX = targetX;
        dotY = targetY;
        ringX = targetX;
        ringY = targetY;
        applyTransforms();
        setVisible(true);
      } else {
        setVisible((prev) => (prev ? prev : true));
      }

      const next = resolveCursorState(e.target);
      if (next.badge !== lastBadge) {
        lastBadge = next.badge;
        setBadgeLabel(next.badge);
      }
      if (next.interactive !== lastInteractive) {
        lastInteractive = next.interactive;
        setIsInteractive(next.interactive);
      }
      if (next.tone !== lastTone) {
        lastTone = next.tone;
        setSurfaceTone(next.tone);
      }

      startTick();
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseEnter = () => {
      if (hasMoved) setVisible(true);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [finePointer, motionEnabled]);

  if (!finePointer || !motionEnabled) return null;

  const hasBadge = Boolean(badgeLabel);

  const dotColorClass =
    surfaceTone === "accent"
      ? "bg-[var(--ink-on-accent)]"
      : "bg-[var(--accent-vermilion)]";

  const ringBaseColorClass =
    surfaceTone === "ink"
      ? "border-[var(--bg-paper)]/45"
      : surfaceTone === "accent"
        ? "border-[var(--ink-on-accent)]/55"
        : "border-[var(--ink-primary)]/40";

  const ringHoverColorClass =
    surfaceTone === "accent"
      ? "border-[var(--ink-on-accent)]"
      : "border-[var(--accent-vermilion)]";

  return (
    <>
      {/* Outer Smooth-Lerp Ring / 64px Circular Action Badge */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed top-0 left-0 z-[70] will-change-transform",
          visible ? "opacity-100" : "opacity-0"
        )}
      >
        <span
          style={{
            transitionTimingFunction: "var(--ease-slam)",
          }}
          className={cn(
            "inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-[240ms]",
            hasBadge
              ? "h-16 w-16 bg-[var(--accent-vermilion)] text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] ring-1 ring-white/25"
              : isInteractive
                ? cn("h-10 w-10 border", ringHoverColorClass)
                : cn("h-7 w-7 border", ringBaseColorClass)
          )}
        >
          {hasBadge && (
            <span className="font-mono text-[11px] leading-none font-bold tracking-[0.14em] uppercase text-white">
              {badgeLabel}
            </span>
          )}
        </span>
      </div>

      {/* Inner Crisp 6px Accent Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed top-0 left-0 z-[71] will-change-transform transition-opacity duration-150",
          visible && !hasBadge ? "opacity-100" : "opacity-0"
        )}
      >
        <span
          className={cn(
            "block h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-150",
            dotColorClass,
            isInteractive && !hasBadge ? "scale-75" : "scale-100"
          )}
        />
      </div>
    </>
  );
}
