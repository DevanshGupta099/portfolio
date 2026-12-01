"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useMotion } from "./MotionContext";
import { cn } from "@/lib/utils";

export function CustomCursor() {
  const pathname = usePathname();
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const lastPosRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -100,
    y: -100,
    active: false,
  });
  const { motionEnabled } = useMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"default" | "link" | "label">("default");
  const [labelText, setLabelText] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setFinePointer(mq.matches);

    const onChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Reset hover badge/link state whenever the route changes
  useEffect(() => {
    setMode("default");
    setLabelText("");
  }, [pathname]);

  useEffect(() => {
    if (!finePointer || !motionEnabled) {
      setVisible(false);
      setMode("default");
      setLabelText("");
      return;
    }

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.3, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.3, ease: "power3" });

    let initialized = false;
    let scrollRaf = 0;

    const syncFromTarget = (target: Element | null) => {
      const labelHost = target?.closest("[data-cursor]");
      const rawLabel = labelHost?.getAttribute("data-cursor")?.trim() ?? "";

      if (rawLabel) {
        setMode("label");
        setLabelText(rawLabel);
      } else if (target?.closest("a, button, [role='button'], summary")) {
        setMode("link");
        setLabelText("");
      } else {
        setMode("default");
        setLabelText("");
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }

      lastPosRef.current = { x: e.clientX, y: e.clientY, active: true };

      if (!initialized) {
        initialized = true;
        gsap.set(el, { x: e.clientX, y: e.clientY });
        setVisible(true);
      } else {
        xTo(e.clientX);
        yTo(e.clientY);
        setVisible((prev) => (prev ? prev : true));
      }

      syncFromTarget(e.target instanceof Element ? e.target : null);
    };

    const handleScroll = () => {
      if (!lastPosRef.current.active || scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const { x, y } = lastPosRef.current;
        const under = document.elementFromPoint(x, y);
        syncFromTarget(under);
      });
    };

    const handleLeave = () => {
      lastPosRef.current.active = false;
      setVisible(false);
      setMode("default");
      setLabelText("");
    };

    const handleEnter = () => {
      if (initialized) setVisible(true);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [finePointer, motionEnabled]);

  if (!finePointer || !motionEnabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={cn(
        "cursor",
        visible && "is-visible",
        mode === "link" && "is-link",
        mode === "label" && "is-label"
      )}
    >
      <span className="cursor__label">{labelText}</span>
    </div>
  );
}
