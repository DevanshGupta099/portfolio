"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [cursorText, setCursorText] = useState("");
  const [cursorVariant, setCursorVariant] = useState<"default" | "hover" | "text" | "hidden">("default");
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorAttr = target.closest("[data-cursor]");
      const cursorTextAttr = target.closest("[data-cursor-text]");
      const isInteractive = target.closest("a, button, [role='button'], input, textarea, select");

      if (cursorTextAttr) {
        const text = cursorTextAttr.getAttribute("data-cursor-text") || "View";
        setCursorText(text);
        setCursorVariant("text");
      } else if (cursorAttr) {
        const variant = cursorAttr.getAttribute("data-cursor") as "hover" | "text" | "default";
        setCursorVariant(variant || "hover");
        setCursorText("");
      } else if (isInteractive) {
        setCursorVariant("hover");
        setCursorText("");
      } else {
        setCursorVariant("default");
        setCursorText("");
      }
    };

    const handleMouseLeave = () => {
      setCursorVariant("hidden");
    };

    const handleMouseEnter = () => {
      setCursorVariant("default");
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Precision Center Dot (Crimson Neon) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 rounded-full bg-[#FF1E44] shadow-[0_0_12px_#FF1E44]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: cursorVariant === "text" || cursorVariant === "hidden" ? 0 : 6,
          height: cursorVariant === "text" || cursorVariant === "hidden" ? 0 : 6,
          opacity: cursorVariant === "hidden" ? 0 : 1,
        }}
        transition={{ duration: 0.12 }}
      />

      {/* Trailing Ring & Morphing Label Container */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 flex items-center justify-center rounded-full border border-[#FF1E44]/60 backdrop-blur-[2px]"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width:
            cursorVariant === "text"
              ? 82
              : cursorVariant === "hover"
              ? 50
              : cursorVariant === "hidden"
              ? 0
              : 30,
          height:
            cursorVariant === "text"
              ? 82
              : cursorVariant === "hover"
              ? 50
              : cursorVariant === "hidden"
              ? 0
              : 30,
          backgroundColor:
            cursorVariant === "text"
              ? "rgba(255, 30, 68, 0.95)"
              : cursorVariant === "hover"
              ? "rgba(255, 30, 68, 0.12)"
              : "rgba(255, 30, 68, 0.03)",
          borderColor:
            cursorVariant === "text"
              ? "transparent"
              : cursorVariant === "hover"
              ? "rgba(255, 30, 68, 0.9)"
              : "rgba(255, 30, 68, 0.4)",
          boxShadow:
            cursorVariant === "hover"
              ? "0 0 25px rgba(255, 30, 68, 0.4)"
              : "none",
          opacity: cursorVariant === "hidden" ? 0 : 1,
        }}
        transition={{ type: "spring", damping: 22, stiffness: 300, mass: 0.4 }}
      >
        {cursorVariant === "text" && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="font-mono text-[10px] font-extrabold tracking-widest text-[#FFFFFF] uppercase"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
