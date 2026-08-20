"use client";

import React, {
  useEffect,
  createContext,
  useContext,
  useRef,
  useState,
  useCallback,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface ScrollToOptions {
  offset?: number;
  duration?: number;
  easing?: (t: number) => number;
  immediate?: boolean;
  lock?: boolean;
  onComplete?: () => void;
}

interface SmoothScrollContextType {
  lenis: Lenis | null;
  scrollTo: (
    target: string | HTMLElement | number,
    options?: ScrollToOptions
  ) => void;
}

export const SmoothScrollContext = createContext<SmoothScrollContextType>({
  lenis: null,
  scrollTo: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const scrollTo = useCallback(
    (target: string | HTMLElement | number, options?: ScrollToOptions) => {
      const lenis = lenisRef.current;
      const defaultDuration = 1.25;
      const defaultEasing = (t: number) =>
        Math.min(1, 1.001 - Math.pow(2, -10 * t));

      if (lenis) {
        lenis.scrollTo(target, {
          offset: options?.offset ?? -70,
          duration: options?.duration ?? defaultDuration,
          easing: options?.easing ?? defaultEasing,
          immediate: options?.immediate ?? false,
          lock: options?.lock ?? false,
          onComplete: options?.onComplete,
        });
      } else {
        if (typeof window !== "undefined") {
          if (typeof target === "number") {
            window.scrollTo({ top: target, behavior: "smooth" });
          } else {
            const el =
              typeof target === "string"
                ? document.querySelector(target)
                : target;
            if (el instanceof HTMLElement) {
              const top =
                el.getBoundingClientRect().top +
                window.scrollY +
                (options?.offset ?? -70);
              window.scrollTo({ top, behavior: "smooth" });
            }
          }
          if (options?.onComplete) {
            setTimeout(options.onComplete, 800);
          }
        }
      }
    },
    []
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.6,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    // Global reference
    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Intercept in-page hash links for fluid inertia scrolling
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          e.preventDefault();
          const offset = href === "#hero" ? 0 : -70;
          lenis.scrollTo(href, {
            offset,
            duration: 1.25,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
          window.history.pushState(null, "", href);
        }
      }
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });

    return () => {
      document.removeEventListener("click", handleAnchorClick, {
        capture: true,
      });
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{ lenis: lenisInstance, scrollTo }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
