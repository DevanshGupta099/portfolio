"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useMotion } from "./MotionContext";

export function PageTransition() {
  const pathname = usePathname();
  const prevPathRef = useRef<string | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useMotion();
  const [bursting, setBursting] = useState(false);

  useEffect(() => {
    const prev = prevPathRef.current;
    prevPathRef.current = pathname;

    if (!motionEnabled) {
      setBursting(false);
      return;
    }

    if (prev !== null && prev !== pathname && pathname.startsWith("/work/")) {
      setBursting(true);
    }
  }, [pathname, motionEnabled]);

  useEffect(() => {
    if (!bursting) return;
    const el = overlayRef.current;
    if (!el) return;

    const tween = gsap.fromTo(
      el,
      { scale: 0.72, opacity: 1 },
      {
        scale: 1.24,
        opacity: 0,
        duration: 0.35,
        ease: "steps(5)",
        onComplete: () => setBursting(false),
      }
    );

    const failsafe = window.setTimeout(() => {
      setBursting(false);
    }, 420);

    return () => {
      window.clearTimeout(failsafe);
      tween.kill();
    };
  }, [bursting]);

  if (!bursting) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[75] flex items-center justify-center overflow-hidden"
    >
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <g stroke="var(--ink-primary)" strokeOpacity="0.45" strokeLinecap="round">
          <line x1="800" y1="450" x2="0" y2="0" strokeWidth="3" />
          <line x1="800" y1="450" x2="260" y2="0" strokeWidth="2" />
          <line x1="800" y1="450" x2="540" y2="0" strokeWidth="4" />
          <line x1="800" y1="450" x2="800" y2="0" strokeWidth="2.5" />
          <line x1="800" y1="450" x2="1060" y2="0" strokeWidth="3.5" />
          <line x1="800" y1="450" x2="1340" y2="0" strokeWidth="2" />
          <line x1="800" y1="450" x2="1600" y2="0" strokeWidth="4" />
          <line x1="800" y1="450" x2="1600" y2="260" strokeWidth="2.5" />
          <line x1="800" y1="450" x2="1600" y2="450" strokeWidth="4.5" />
          <line x1="800" y1="450" x2="1600" y2="660" strokeWidth="2" />
          <line x1="800" y1="450" x2="1600" y2="900" strokeWidth="3.5" />
          <line x1="800" y1="450" x2="1340" y2="900" strokeWidth="2" />
          <line x1="800" y1="450" x2="1060" y2="900" strokeWidth="4" />
          <line x1="800" y1="450" x2="800" y2="900" strokeWidth="2.5" />
          <line x1="800" y1="450" x2="540" y2="900" strokeWidth="3" />
          <line x1="800" y1="450" x2="260" y2="900" strokeWidth="2" />
          <line x1="800" y1="450" x2="0" y2="900" strokeWidth="4" />
          <line x1="800" y1="450" x2="0" y2="640" strokeWidth="2" />
          <line x1="800" y1="450" x2="0" y2="450" strokeWidth="3.5" />
          <line x1="800" y1="450" x2="0" y2="240" strokeWidth="2.5" />
        </g>
        <circle
          cx="800"
          cy="450"
          r="190"
          fill="none"
          stroke="var(--accent-vermilion)"
          strokeWidth="4"
          strokeOpacity="0.85"
        />
      </svg>
    </div>
  );
}
