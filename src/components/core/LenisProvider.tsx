"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotion } from "./MotionContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface LenisContextValue {
  scrollTo: (
    target: string | number,
    options?: { offset?: number; immediate?: boolean }
  ) => void;
  stop: () => void;
  start: () => void;
  getLenis: () => Lenis | null;
}

const LenisContext = createContext<LenisContextValue | null>(null);

function resolveSelector(target: string): Element | null {
  const normalized = target.startsWith("/#") ? target.slice(1) : target;
  if (normalized === "#top" || normalized === "#") {
    return document.body;
  }
  if (normalized.startsWith("#")) {
    return document.getElementById(normalized.slice(1));
  }
  return (
    document.getElementById(normalized) ?? document.querySelector(normalized)
  );
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const { motionEnabled } = useMotion();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const fineDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!motionEnabled || !fineDesktop) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.12,
      wheelMultiplier: 1,
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    if (document.documentElement.hasAttribute("data-loading")) {
      lenis.stop();
    }

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [motionEnabled]);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  const scrollTo = useCallback(
    (
      target: string | number,
      options?: { offset?: number; immediate?: boolean }
    ) => {
      const lenis = lenisRef.current;

      if (motionEnabled && lenis) {
        if (typeof target === "number") {
          lenis.scrollTo(target, {
            offset: options?.offset ?? 0,
            immediate: options?.immediate ?? false,
          });
          return;
        }

        const normalized = target.startsWith("/#") ? target.slice(1) : target;
        if (normalized === "#top" || normalized === "#") {
          lenis.scrollTo(0, { immediate: options?.immediate ?? false });
          return;
        }

        const el = resolveSelector(normalized);
        if (el instanceof HTMLElement) {
          lenis.scrollTo(el, {
            offset: options?.offset ?? 0,
            immediate: options?.immediate ?? false,
          });
        } else {
          lenis.scrollTo(normalized, {
            offset: options?.offset ?? 0,
            immediate: options?.immediate ?? false,
          });
        }
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({
          top: target + (options?.offset ?? 0),
          behavior: "auto",
        });
        return;
      }

      const el = resolveSelector(target);
      if (el) {
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY + (options?.offset ?? 0);
        window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      }
    },
    [motionEnabled]
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const getLenis = useCallback(() => lenisRef.current, []);

  const value = useMemo<LenisContextValue>(
    () => ({
      scrollTo,
      stop,
      start,
      getLenis,
    }),
    [scrollTo, stop, start, getLenis]
  );

  return (
    <LenisContext.Provider value={value}>{children}</LenisContext.Provider>
  );
}

export function useLenis(): LenisContextValue {
  const ctx = useContext(LenisContext);
  if (!ctx) {
    throw new Error("useLenis must be used within a LenisProvider");
  }
  return ctx;
}
