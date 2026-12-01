"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotion } from "./MotionContext";
import { useLenis } from "./LenisProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase, ScrollTrigger);
  CustomEase.create("cut", ".76,0,.24,1");
}

const SESSION_KEY = "dg-seen";
const F = (n: number) => n / 24;

function buildWaveClip(progress: number, timeMs: number): string {
  const pts: string[] = ["0% 0%", "100% 0%"];
  const steps = 12;
  const amp = progress > 96 || progress < 2 ? 0 : 4.5;
  for (let i = steps; i >= 0; i--) {
    const xPct = (i / steps) * 100;
    const wave = Math.sin(0.9 * i + timeMs / 220) * amp;
    const yPct = Math.max(0, Math.min(100, 100 - progress + wave));
    pts.push(`${xPct.toFixed(1)}% ${yPct.toFixed(1)}%`);
  }
  return `polygon(${pts.join(", ")})`;
}

export function Preloader() {
  const pathname = usePathname();
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const completedRef = useRef(false);
  const [visible, setVisible] = useState(true);

  const { motionEnabled } = useMotion();
  const { stop, start } = useLenis();

  useEffect(() => {
    const root = document.documentElement;
    const isHome = pathname === "/";

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      // Ignore storage access errors
    }

    let savedMotion: string | null = null;
    try {
      savedMotion = localStorage.getItem("dg-motion");
    } catch {
      // Ignore storage access errors
    }

    const osReduced =
      savedMotion !== "on" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (completedRef.current || !isHome || alreadySeen || !motionEnabled || osReduced) {
      completedRef.current = true;
      root.removeAttribute("data-loading");
      root.setAttribute("data-preloader-seen", "1");
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setVisible(false);
      start();
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("dg:intro"));
      return;
    }

    root.setAttribute("data-loading", "1");
    stop();

    const loaderEl = loaderRef.current;
    const pctEl = pctRef.current;
    const inkMask = document.querySelector<HTMLElement>(".hero__inkmask");

    if (!loaderEl || !pctEl) {
      completedRef.current = true;
      root.removeAttribute("data-loading");
      setVisible(false);
      start();
      window.dispatchEvent(new Event("dg:intro"));
      return;
    }

    // Set initial frame immediately so hero name starts outlined before ink rises
    pctEl.textContent = "000";
    if (inkMask) {
      inkMask.style.clipPath = buildWaveClip(0, performance.now());
    }

    const state = { p: 0 };
    let lastShown = 0;
    let disposed = false;
    let delayCall: gsap.core.Tween | null = null;
    let exitTween: gsap.core.Tween | null = null;

    const finish = () => {
      if (disposed) return;
      completedRef.current = true;
      root.removeAttribute("data-loading");
      root.setAttribute("data-preloader-seen", "1");
      if (inkMask) {
        inkMask.style.clipPath = "";
      }
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setVisible(false);
      start();
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const failsafe = window.setTimeout(() => {
      window.dispatchEvent(new Event("dg:intro"));
      finish();
    }, 6500);

    const tween = gsap.to(state, {
      p: 100,
      duration: 1.55,
      ease: "power2.inOut",
      onUpdate: () => {
        if (disposed) return;
        const rounded = Math.round(state.p);
        if (rounded !== lastShown) {
          lastShown = rounded;
          pctEl.textContent = String(rounded).padStart(3, "0");
        }
        if (inkMask) {
          inkMask.style.clipPath = buildWaveClip(state.p, performance.now());
        }
      },
      onComplete: () => {
        if (disposed) return;
        pctEl.textContent = "100";
        if (inkMask) {
          inkMask.style.clipPath = buildWaveClip(100, performance.now());
        }

        const readyPromise =
          document.fonts && document.fonts.ready
            ? document.fonts.ready
            : Promise.resolve();

        Promise.race([
          readyPromise,
          new Promise((resolve) => window.setTimeout(resolve, 450)),
        ]).then(() => {
          if (disposed) return;
          delayCall = gsap.delayedCall(F(3), () => {
            if (disposed) return;
            window.clearTimeout(failsafe);
            completedRef.current = true;
            root.removeAttribute("data-loading");
            root.setAttribute("data-preloader-seen", "1");
            try {
              sessionStorage.setItem(SESSION_KEY, "1");
            } catch {
              // Ignore storage errors
            }
            window.dispatchEvent(new Event("dg:intro"));

            exitTween = gsap.to(loaderEl, {
              yPercent: 100,
              duration: F(8),
              ease: "cut",
              onComplete: finish,
            });
          });
        });
      },
    });

    return () => {
      disposed = true;
      window.clearTimeout(failsafe);
      tween.kill();
      delayCall?.kill();
      exitTween?.kill();
    };
  }, [pathname, motionEnabled, stop, start]);

  if (!visible || pathname !== "/") return null;

  return (
    <div ref={loaderRef} className="loader" data-preloader="true" aria-hidden="true">
      <span className="label">
        Inking page 01<span className="loader__dots" />
      </span>
      <span ref={pctRef} className="loader__pct">
        000
      </span>
    </div>
  );
}
