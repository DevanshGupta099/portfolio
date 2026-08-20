"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const STATUS_STAGES = [
  { threshold: 25, label: "INITIALIZING SYSTEM CORE..." },
  { threshold: 60, label: "CALIBRATING FULL-STACK & AI WORKSPACES..." },
  { threshold: 90, label: "COMPILING WEBGL 3D CANVAS & SHADERS..." },
  { threshold: 100, label: "WORKSPACE READY // ACCESS GRANTED" },
];

export function ScreenLoader() {
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState(STATUS_STAGES[0].label);
  const [isExiting, setIsExiting] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";

    const totalDuration = 2400; // 2.4s for smooth, steady pacing
    const startTime = Date.now();

    let animationFrameId: number;

    const updateLoader = () => {
      const elapsed = Date.now() - startTime;
      const t = Math.min(1, elapsed / totalDuration);

      // Smooth cubic deceleration (eased progress 0 to 100)
      const current = Math.min(100, Math.floor((1 - Math.pow(1 - t, 2.8)) * 100));
      setProgress(current);

      // Update status text
      const currentStage = STATUS_STAGES.find((s) => current <= s.threshold) || STATUS_STAGES[STATUS_STAGES.length - 1];
      setStatusText(currentStage.label);

      if (t < 1) {
        animationFrameId = requestAnimationFrame(updateLoader);
      } else {
        setProgress(100);
        setStatusText(STATUS_STAGES[STATUS_STAGES.length - 1].label);

        // Pause briefly at 100% so user sees completion
        setTimeout(() => {
          setIsExiting(true);
          document.body.style.overflow = "";

          // Unmount after exit slide-up finishes
          setTimeout(() => {
            setShouldRender(false);
          }, 850);
        }, 280);
      }
    };

    animationFrameId = requestAnimationFrame(updateLoader);

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.body.style.overflow = "";
    };
  }, []);

  if (!mounted || !shouldRender) return null;

  return (
    <motion.div
      initial={{ y: "0%" }}
      animate={isExiting ? { y: "-100%" } : { y: "0%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-12 bg-[#070709] text-[#F8FAFC] select-none cyber-grid pointer-events-auto overflow-hidden"
    >
      {/* Top Header: Clean Telemetry */}
      <div className="flex items-center justify-between font-mono text-xs text-[#A1A1AA] border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF1E44] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF1E44]"></span>
          </span>
          <span className="font-bold text-[#F8FAFC] tracking-wider">DEV.SYSTEMS</span>
        </div>
        <div className="text-[11px] text-[#71717A] tracking-wider">
          <span>NEW DELHI · IST</span>
        </div>
      </div>

      {/* Main Center Stage */}
      <div className="max-w-xl w-full mx-auto my-auto flex flex-col items-center text-center px-4">
        
        {/* Author Title */}
        <h1 className="font-syne font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-[#F8FAFC] mb-2">
          DEVANSH <span className="text-gradient-red">GUPTA</span>
        </h1>

        {/* Subtitle */}
        <p className="font-mono text-xs sm:text-sm text-[#A1A1AA] uppercase tracking-widest mb-10">
          Full-Stack <span className="text-[#FF1E44]">·</span> System Architecture <span className="text-[#FF1E44]">·</span> Applied AI
        </p>

        {/* Large Digital Counter (0% to 100%) */}
        <div className="flex items-baseline justify-center mb-6">
          <span className="font-syne font-black text-6xl sm:text-7xl md:text-8xl tracking-tight text-[#FFFFFF] tabular-nums drop-shadow-[0_0_25px_rgba(255,255,255,0.2)]">
            {progress}
          </span>
          <span className="font-mono text-2xl sm:text-3xl text-[#FF1E44] font-bold ml-1">
            %
          </span>
        </div>

        {/* Precision High-Tech Loading Bar (100% GPU Composited) */}
        <div className="w-full max-w-md h-3 sm:h-3.5 bg-[#0E0C10] border border-white/[0.14] rounded-full p-[2.5px] overflow-hidden relative shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)] mb-4">
          <div
            className="w-full h-full rounded-full bg-gradient-to-r from-[#9F1239] via-[#FF1E44] to-[#FB7185] relative shadow-[0_0_20px_rgba(255,30,68,0.7)]"
            style={{
              transform: `scaleX(${Math.max(0.01, progress / 100)})`,
              transformOrigin: "left center",
              willChange: "transform",
            }}
          >
            {/* Glowing Leading Energy Tip */}
            {progress > 2 && (
              <span className="absolute right-0.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_#FFFFFF]" />
            )}
          </div>
        </div>

        {/* Sub-bar Telemetry */}
        <div className="w-full max-w-md flex items-center justify-between font-mono text-[11px] text-[#A1A1AA] pt-1">
          <span className="text-[#E2E8F0] tracking-wide text-left truncate pr-2">
            {statusText}
          </span>
          <span className="text-[#FF1E44] font-bold shrink-0">
            [{progress}/100]
          </span>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="flex items-center justify-between font-mono text-[11px] text-[#71717A] border-t border-white/[0.08] pt-4">
        <span>PORTFOLIO OS // 2026</span>
        <span className={progress === 100 ? "font-semibold text-[#FF1E44]" : "font-semibold text-[#A1A1AA]"}>
          {progress === 100 ? "SYSTEM READY" : "LOADING ASSETS"}
        </span>
      </div>
    </motion.div>
  );
}
