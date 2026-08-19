"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { techStack, domainsOfInterest, TechItem } from "@/lib/data/skills";
import {
  Layout,
  Server,
  BrainCircuit,
  Code2,
  Database,
  Cpu,
  Terminal,
  Layers,
  Sparkles,
} from "lucide-react";

const domainIconMap: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-5 h-5 text-[#FF1E44]" />,
  Server: <Server className="w-5 h-5 text-[#FF1E44]" />,
  BrainCircuit: <BrainCircuit className="w-5 h-5 text-[#FF1E44]" />,
};

const CATEGORIES = [
  { id: "all", label: "All Technologies", icon: Layers },
  { id: "languages", label: "Programming Languages", icon: Code2 },
  { id: "frontend", label: "Frontend Engineering", icon: Layout },
  { id: "backend", label: "Backend & Systems", icon: Server },
  { id: "databases", label: "Databases & Storage", icon: Database },
  { id: "ai_ml", label: "Applied AI & Vision", icon: BrainCircuit },
  { id: "devops", label: "DevOps & Tooling", icon: Terminal },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("languages");

  const filteredTech =
    activeCategory === "all"
      ? techStack
      : techStack.filter((t) => t.category === activeCategory);

  return (
    <section id="skills" className="relative w-full py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#FF1E44] uppercase tracking-widest mb-3">
            <span className="w-2 h-2 rounded-full bg-[#FF1E44] shadow-[0_0_8px_rgba(255,30,68,0.8)]" />
            <span>02 // SKILLS &amp; TECHNICAL ECOSYSTEM</span>
          </div>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl text-[#F8FAFC] tracking-tight">
            Languages &amp; <span className="text-gradient-red">Technical Stack.</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-[#A1A1AA] max-w-xs md:text-right">
          PRODUCTION-TESTED TECHNOLOGIES
        </p>
      </div>

      {/* Core Engineering Disciplines Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-14">
        {domainsOfInterest.map((domain, idx) => (
          <div
            key={domain.title}
            className="p-8 rounded-3xl glass-panel border-white/[0.08] flex flex-col justify-between gap-6 relative overflow-hidden group hover:border-[#FF1E44]/50 hover:shadow-[0_0_35px_rgba(255,30,68,0.2)] transition-all duration-300"
          >
            {/* Top Index & Icon */}
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-[#070709] border border-white/[0.1] flex items-center justify-center group-hover:border-[#FF1E44]/50 transition-colors shadow-lg">
                {domainIconMap[domain.iconName] || <Cpu className="w-5 h-5 text-[#FF1E44]" />}
              </div>
              <span className="font-mono text-xs text-[#71717A] font-bold">
                {`:: 0${idx + 1}`}
              </span>
            </div>

            {/* Title & Narrative */}
            <div>
              <h3 className="font-syne font-bold text-2xl text-[#F8FAFC] group-hover:text-[#FF1E44] transition-colors">
                {domain.title}
              </h3>
              <p className="font-sans text-xs text-[#A1A1AA] mt-3 leading-relaxed">
                {domain.description}
              </p>
            </div>

            {/* Focus Tag Strip */}
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
              {domain.focusAreas.map((area) => (
                <span
                  key={area}
                  className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#FF1E44]/10 text-[#FDA4AF] border border-[#FF1E44]/25 font-semibold"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Category Filter Pills */}
      <div className="pt-14 pb-8 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-mono text-xs tracking-wider shrink-0 transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-[#FF1E44] to-[#E11D48] text-white font-bold shadow-[0_0_20px_rgba(255,30,68,0.4)]"
                  : "glass-panel text-[#A1A1AA] hover:text-white hover:border-[#FF1E44]/40"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Languages & Technologies Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2"
      >
        <AnimatePresence mode="popLayout">
          {filteredTech.map((tech) => (
            <motion.div
              layout
              key={tech.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="p-6 rounded-2xl glass-panel border-white/[0.08] flex flex-col justify-between gap-4 hover:border-[#FF1E44]/50 hover:shadow-[0_10px_30px_rgba(0,0,0,0.6),0_0_25px_rgba(255,30,68,0.15)] transition-all duration-300 group"
            >
              {/* Card Top: Name & Tier Badge */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-syne font-bold text-xl text-[#F8FAFC] group-hover:text-white transition-colors flex items-center gap-2">
                    <span>{tech.name}</span>
                    {tech.highlight && (
                      <Sparkles className="w-3.5 h-3.5 text-[#FB7185]" />
                    )}
                  </h4>
                  <span className="font-mono text-[10px] text-[#A1A1AA] uppercase tracking-wider block mt-0.5 font-semibold">
                    {tech.categoryLabel}
                  </span>
                </div>

                <span
                  className={`font-mono text-[10px] px-2.5 py-1 rounded-md font-bold uppercase tracking-wider ${
                    tech.tier === "Core"
                      ? "bg-[#FF1E44]/15 text-[#FDA4AF] border border-[#FF1E44]/30"
                      : tech.tier === "Advanced"
                      ? "bg-[#FB7185]/15 text-[#FECDD3] border border-[#FB7185]/30"
                      : "bg-white/[0.06] text-[#E2E8F0] border border-white/[0.1]"
                  }`}
                >
                  {tech.tier}
                </span>
              </div>

              {/* Role / Context Description */}
              <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed">
                {tech.role}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

    </section>
  );
}
