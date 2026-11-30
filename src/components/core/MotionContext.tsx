"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface MotionContextValue {
  motionEnabled: boolean;
  prefersReducedMotion: boolean;
  toggleMotion: () => void;
  setMotionEnabled: (enabled: boolean) => void;
}

const MotionContext = createContext<MotionContextValue | null>(null);

const STORAGE_KEY = "dg-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [motionEnabled, setMotionEnabledState] = useState<boolean>(true);
  const [prefersReducedMotion, setPrefersReducedMotion] =
    useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  // Sync initial motion preference from DOM / localStorage / OS media query
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    let initialEnabled = !mediaQuery.matches;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "off") {
        initialEnabled = false;
      } else if (saved === "on") {
        initialEnabled = true;
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }

    setMotionEnabledState(initialEnabled);
    document.documentElement.setAttribute(
      "data-motion",
      initialEnabled ? "on" : "off"
    );
    setHydrated(true);

    const handleMediaChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) {
          const next = !event.matches;
          setMotionEnabledState(next);
          document.documentElement.setAttribute(
            "data-motion",
            next ? "on" : "off"
          );
        }
      } catch {
        const next = !event.matches;
        setMotionEnabledState(next);
        document.documentElement.setAttribute(
          "data-motion",
          next ? "on" : "off"
        );
      }
    };

    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  // Keep <html data-motion="on|off"> synchronized whenever state changes
  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.setAttribute(
      "data-motion",
      motionEnabled ? "on" : "off"
    );
  }, [motionEnabled, hydrated]);

  const setMotionEnabled = useCallback((enabled: boolean) => {
    setMotionEnabledState(enabled);
    document.documentElement.setAttribute(
      "data-motion",
      enabled ? "on" : "off"
    );
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleMotion = useCallback(() => {
    setMotionEnabledState((prev) => {
      const next = !prev;
      document.documentElement.setAttribute(
        "data-motion",
        next ? "on" : "off"
      );
      try {
        localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const value = useMemo<MotionContextValue>(
    () => ({
      motionEnabled,
      prefersReducedMotion,
      toggleMotion,
      setMotionEnabled,
    }),
    [motionEnabled, prefersReducedMotion, toggleMotion, setMotionEnabled]
  );

  return (
    <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
  );
}

export function useMotion(): MotionContextValue {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error("useMotion must be used within a MotionProvider");
  }
  return ctx;
}
