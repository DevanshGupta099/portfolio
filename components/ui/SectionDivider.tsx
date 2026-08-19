"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionDividerProps {
  label?: string;
  index?: string;
  className?: string;
}

export function SectionDivider({ label, index, className = "" }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-80px 0px -80px 0px" });

  return (
    <div
      ref={ref}
      className={`relative w-full py-20 flex items-center justify-center overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Base Hairline Divider */}
      <div className="absolute inset-x-0 h-[1px] bg-white/[0.06]" />

      {/* Crimson Laser Beam */}
      <motion.div
        className="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FF1E44] via-[#FB7185] to-transparent shadow-[0_0_20px_#FF1E44]"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isInView ? { scaleX: 1, opacity: [0, 1, 0.85] } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Central Node Badge */}
      <div className="relative z-10 flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#0E0C10]/95 border border-[#FF1E44]/40 backdrop-blur-md shadow-[0_0_20px_rgba(255,30,68,0.2)]">
        <motion.div
          className="w-2 h-2 rounded-full bg-[#FF1E44]"
          animate={
            isInView
              ? { scale: [1, 1.8, 1], opacity: [0.7, 1, 0.7] }
              : { scale: 1, opacity: 0.4 }
          }
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
        {index && (
          <span className="font-mono text-[11px] text-[#FF1E44] font-bold tracking-widest uppercase">
            {index}
          </span>
        )}
        {label && (
          <>
            <span className="text-[#71717A] text-xs">::</span>
            <span className="font-mono text-[11px] text-[#F8FAFC] tracking-widest uppercase">
              {label}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
