"use client";

import React, { useEffect, useRef, useState } from "react";
import { useMotion } from "./MotionContext";
import { cn } from "@/lib/utils";

const LERP_FACTOR = 0.22;

export function CustomCursor() {
  const followerRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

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
      setLabel(null);
      return;
    }

    let rafId = 0;
    let hasMoved = false;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let lastLabel: string | null = null;

    const tick = () => {
      currentX += (targetX - currentX) * LERP_FACTOR;
      currentY += (targetY - currentY) * LERP_FACTOR;

      const el = followerRef.current;
      if (el) {
        el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }

      const delta = Math.hypot(targetX - currentX, targetY - currentY);
      if (delta > 0.08) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        if (el) {
          el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        }
        rafId = 0;
      }
    };

    const startTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const resolveCursorLabel = (target: EventTarget | null): string | null => {
      if (!(target instanceof Element)) return null;
      const host = target.closest("[data-cursor]");
      if (!host) return null;
      const raw = host.getAttribute("data-cursor")?.trim().toUpperCase();
      return raw ? raw : null;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }

      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasMoved) {
        hasMoved = true;
        currentX = targetX;
        currentY = targetY;
        const el = followerRef.current;
        if (el) {
          el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        }
        setVisible(true);
      } else {
        setVisible((prev) => (prev ? prev : true));
      }

      const nextLabel = resolveCursorLabel(e.target);
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setLabel(nextLabel);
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

  const isExpanded = Boolean(label);
  const isInkPill = label === "VISIT" || label === "LINK";

  return (
    <div
      ref={followerRef}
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
          "inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-[250ms]",
          isExpanded
            ? isInkPill
              ? "h-7 border border-[var(--bg-paper)]/35 bg-[var(--ink-primary)] px-3 text-[var(--bg-paper)] shadow-[2px_3px_0px_rgba(17,17,17,0.35)]"
              : "h-7 border border-[var(--ink-primary)] bg-[var(--accent-vermilion)] px-3 text-[var(--ink-on-accent)] shadow-[2px_3px_0px_var(--ink-primary)]"
            : "h-2 w-2 bg-[var(--ink-primary)] ring-1 ring-[var(--bg-paper)]/75"
        )}
      >
        {isExpanded && (
          <span className="font-mono text-[10px] leading-none font-bold tracking-[0.14em] whitespace-nowrap uppercase">
            {label}
          </span>
        )}
      </span>
    </div>
  );
}
