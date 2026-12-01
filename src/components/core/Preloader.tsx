"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotion } from "./MotionContext";
import { useLenis } from "./LenisProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SESSION_KEY = "dg-seen";
const JAGGED_OPEN =
  "polygon(0% 0%, 100% 0%, 100% 100%, 88% 97%, 75% 100%, 62% 96%, 50% 100%, 38% 97%, 25% 100%, 12% 96%, 0% 100%)";
const JAGGED_WIPED =
  "polygon(0% 0%, 100% 0%, 100% 0%, 88% 0%, 75% 0%, 62% 0%, 50% 0%, 38% 0%, 25% 0%, 12% 0%, 0% 0%)";

export function Preloader() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const countRef = useRef<HTMLSpanElement | null>(null);
  const hasAttemptedRef = useRef<boolean>(false);
  const [dismissed, setDismissed] = useState<boolean>(false);

  const { motionEnabled } = useMotion();
  const { stop, start } = useLenis();

  useEffect(() => {
    if (dismissed || hasAttemptedRef.current) return;

    let alreadySeen =
      document.documentElement.getAttribute("data-preloader-seen") === "1";
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        alreadySeen = true;
      }
    } catch {
      // Ignore storage access errors
    }

    const rootMotionOff =
      document.documentElement.getAttribute("data-motion") === "off";
    const osReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (alreadySeen || !motionEnabled || rootMotionOff || osReduced) {
      hasAttemptedRef.current = true;
      document.documentElement.setAttribute("data-preloader-seen", "1");
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage access errors
      }
      setDismissed(true);
      start();
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("dg:intro"));
      return;
    }

    const curtain = containerRef.current;
    const counterEl = countRef.current;
    if (!curtain || !counterEl) return;

    hasAttemptedRef.current = true;
    stop();

    const finishDismiss = () => {
      document.documentElement.setAttribute("data-preloader-seen", "1");
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage access errors
      }
      setDismissed(true);
      start();
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("dg:intro"));
    };

    const failsafeTimer = window.setTimeout(() => {
      finishDismiss();
    }, 7000);

    const counter = { value: 0 };
    let lastRendered = -1;

    const tl = gsap.timeline({
      onComplete: () => {
        window.clearTimeout(failsafeTimer);
        finishDismiss();
      },
    });

    tl.to(counter, {
      value: 100,
      duration: 1.0,
      ease: "power2.inOut",
      onUpdate: () => {
        const rounded = Math.round(counter.value);
        if (rounded !== lastRendered) {
          lastRendered = rounded;
          counterEl.textContent = String(rounded).padStart(3, "0");
        }
      },
    }).fromTo(
      curtain,
      { clipPath: JAGGED_OPEN },
      {
        clipPath: JAGGED_WIPED,
        duration: 0.72,
        ease: "power4.inOut",
        onStart: () => {
          document.documentElement.setAttribute("data-preloader-seen", "1");
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
          } catch {
            // Ignore storage access errors
          }
          window.dispatchEvent(new Event("dg:intro"));
        },
      },
      "+=0.06"
    );

    return () => {
      window.clearTimeout(failsafeTimer);
      tl.kill();
      start();
    };
  }, [motionEnabled, dismissed, stop, start]);

  // Immediately bail out if motion is disabled before or during entrance
  useEffect(() => {
    if (!motionEnabled && !dismissed) {
      document.documentElement.setAttribute("data-preloader-seen", "1");
      setDismissed(true);
      start();
      ScrollTrigger.refresh();
    }
  }, [motionEnabled, dismissed, start]);

  if (dismissed) return null;

  return (
    <div
      ref={containerRef}
      data-preloader="true"
      aria-hidden="true"
      style={{ clipPath: JAGGED_OPEN }}
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#111111] px-6 py-8 text-[#F4F1EA] sm:px-12 sm:py-10"
    >
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-[#F4F1EA]/70">
        <span>Vol. 01 · Devansh Gupta</span>
        <span className="font-kanji-stamp text-base text-[var(--accent-vermilion)]">
          第一章
        </span>
      </div>

      <div className="flex items-end justify-between gap-4 border-t border-[#F4F1EA]/20 pt-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] sm:text-sm">
          Inking page 01
        </p>
        <p className="font-display-manga text-6xl tabular-nums leading-none sm:text-8xl md:text-9xl">
          <span ref={countRef}>000</span>
        </p>
      </div>
    </div>
  );
}
