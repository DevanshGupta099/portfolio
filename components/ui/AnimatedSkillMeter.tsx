"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface AnimatedSkillMeterProps {
  name: string;
  level: number;
  tag?: string;
  highlight?: boolean;
}

export function AnimatedSkillMeter({
  name,
  level,
  tag,
  highlight,
}: AnimatedSkillMeterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div
      ref={ref}
      className="flex flex-col gap-2.5 p-4 rounded-2xl glass-panel border-white/[0.06] hover:border-[#FF1E44]/40 transition-all duration-300 group"
    >
      <div className="flex items-center justify-between font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className={`font-bold ${highlight ? "text-[#F8FAFC]" : "text-[#A1A1AA]"}`}>
            {name}
          </span>
          {tag && (
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                highlight
                  ? "text-[#FF1E44] bg-[#FF1E44]/10 border-[#FF1E44]/30"
                  : "text-[#FB7185] bg-[#FB7185]/10 border-[#FB7185]/30"
              }`}
            >
              {tag}
            </span>
          )}
        </div>
        <span className="text-[#71717A] text-[11px] font-bold">{level}%</span>
      </div>

      {/* Progress Track */}
      <div className="w-full h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className={`h-full rounded-full ${
            highlight
              ? "bg-gradient-to-r from-[#FF1E44] to-[#E11D48] shadow-[0_0_12px_#FF1E44]"
              : "bg-gradient-to-r from-[#FB7185] to-[#BE123C] shadow-[0_0_12px_#FB7185]"
          }`}
        />
      </div>
    </div>
  );
}
