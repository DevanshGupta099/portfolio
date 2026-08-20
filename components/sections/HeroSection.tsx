"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion, type Variants } from "framer-motion";
import { profile } from "@/lib/data/profile";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowDownRight, ArrowUpRight, Terminal, MapPin, Sparkles, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

// Dynamic import with ssr: false for R3F Canvas
const HeroCanvas = dynamic(() => import("@/components/3d/HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[380px] flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-2 border-[#FF1E44]/30 border-t-[#FF1E44] animate-spin" />
    </div>
  ),
});

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const nameParts = profile.name.toUpperCase().split(" "); // ["DEVANSH", "GUPTA"]

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.05,
      },
    },
  };

  const lineRevealVariants: Variants = {
    hidden: { y: "105%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 sm:pt-28 pb-10 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Top Header: Location, Availability & Role */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4 text-xs font-mono"
      >
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-[#FF1E44] border-[#FF1E44]/40 shadow-[0_0_15px_rgba(255,30,68,0.2)] group hover:border-[#FF1E44] transition-colors">
            {/* Animated activity equalizer bars in signature crimson */}
            <span className="flex items-end gap-[2px] h-3 w-3.5" aria-hidden="true">
              <span className="w-[2px] h-3 bg-[#FF1E44] rounded-full animate-pulse" />
              <span className="w-[2px] h-2 bg-[#FB7185] rounded-full animate-pulse [animation-delay:150ms]" />
              <span className="w-[2px] h-3.5 bg-[#FF1E44] rounded-full animate-pulse [animation-delay:300ms]" />
              <span className="w-[2px] h-1.5 bg-[#FB7185] rounded-full animate-pulse [animation-delay:450ms]" />
            </span>
            <span className="font-bold text-[11px] tracking-wider uppercase">Available for Opportunities</span>
          </span>
          <span className="text-[#A1A1AA] hidden sm:inline-block">
            FULL-STACK · SOFTWARE DEVELOPMENT · DISTRIBUTED SYSTEMS
          </span>
        </div>

        <div className="flex items-center gap-4 text-[#A1A1AA]">
          <span className="flex items-center gap-1.5 text-[#E2E8F0] font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#FF1E44]" />
            <span>Bangalore &amp; New Delhi, India</span>
          </span>
          <span className="hidden md:inline-block text-white/[0.1]">|</span>
          <span className="text-[#FF1E44] font-bold hidden md:inline-flex items-center gap-1.5 bg-[#FF1E44]/10 px-2.5 py-0.5 rounded-full border border-[#FF1E44]/20">
            <Sparkles className="w-3 h-3 text-[#FF1E44]" />
            <span>Open to Collaboration</span>
          </span>
        </div>
      </motion.div>

      {/* Main Hero: Headline & 3D Interactive Core */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center my-auto py-8 lg:py-12">
        
        {/* Left Column: Heading & Objective */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col gap-5 z-10 pr-2 lg:pr-6"
        >
          {/* Sub-label */}
          <motion.div variants={fadeUpVariants} className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF1E44]/10 border border-[#FF1E44]/30 text-[#FF1E44] font-mono text-xs font-bold tracking-widest uppercase">
              <Terminal className="w-3.5 h-3.5" />
              FULL-STACK DEVELOPER &amp; SOFTWARE ENGINEER
            </span>
          </motion.div>

          {/* Syne Headline - Well Spaced & Unclipped */}
          <h1 className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5.5rem] tracking-normal text-[#F8FAFC] leading-[0.96] select-none">
            {nameParts.map((word, idx) => (
              <div key={word} className="overflow-visible py-0.5 px-0.5">
                <motion.span
                  variants={lineRevealVariants}
                  className={`inline-block ${
                    idx === 1 ? "text-gradient-red" : "text-[#F8FAFC]"
                  }`}
                >
                  {word}
                </motion.span>
                {idx === 0 && <br />}
              </div>
            ))}
          </h1>

          {/* Career Objective in Space Grotesk */}
          <motion.div variants={fadeUpVariants} className="mt-1 max-w-2xl">
            <blockquote className="font-space text-base sm:text-lg md:text-xl text-[#A1A1AA] leading-relaxed border-l-2 border-[#FF1E44] pl-5 py-1">
              &ldquo;{profile.careerObjective}&rdquo;
            </blockquote>
          </motion.div>

          {/* Action Trigger Buttons */}
          <motion.div
            variants={fadeUpVariants}
            className="flex flex-wrap items-center gap-4 pt-3"
          >
            <MagneticButton strength={0.3}>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#projects", { offset: -70, duration: 1.3 });
                  window.history.pushState(null, "", "#projects");
                }}
                data-cursor-text="Explore"
                className="group relative flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#FF1E44] via-[#E11D48] to-[#9F1239] text-[#FFFFFF] font-mono text-xs sm:text-sm font-extrabold tracking-wider hover:shadow-[0_0_35px_rgba(255,30,68,0.6)] transition-all duration-300"
              >
                <span>EXPLORE WORK</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.3}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#contact", { offset: -70, duration: 1.3 });
                  window.history.pushState(null, "", "#contact");
                }}
                data-cursor-text="Connect"
                className="group flex items-center gap-3 px-7 py-3.5 rounded-full glass-panel text-[#F8FAFC] font-mono text-xs sm:text-sm font-bold tracking-wider hover:border-[#FF1E44] hover:text-[#FF1E44] hover:shadow-[0_0_25px_rgba(255,30,68,0.25)] transition-all duration-300"
              >
                <span>GET IN TOUCH</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF1E44] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </MagneticButton>

            {/* Social Icons */}
            <div className="flex items-center gap-2 ml-auto sm:ml-2">
              <MagneticButton strength={0.35}>
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  data-cursor-text="GitHub"
                  className="p-3.5 rounded-full glass-panel text-[#A1A1AA] hover:text-[#FF1E44] hover:border-[#FF1E44]/60 hover:shadow-[0_0_20px_rgba(255,30,68,0.3)] transition-all duration-300 inline-flex"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.35}>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  data-cursor-text="LinkedIn"
                  className="p-3.5 rounded-full glass-panel text-[#A1A1AA] hover:text-[#FF1E44] hover:border-[#FF1E44]/60 hover:shadow-[0_0_20px_rgba(255,30,68,0.3)] transition-all duration-300 inline-flex"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: 3D Interactive Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 h-[380px] sm:h-[460px] lg:h-[520px] w-full relative flex items-center justify-center"
        >
          <HeroCanvas />

          {/* Interactive Tag */}
          <div className="absolute bottom-2 right-2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-lg glass-panel font-mono text-[10px] text-[#FF1E44] border-[#FF1E44]/30 pointer-events-none shadow-[0_0_15px_rgba(255,30,68,0.2)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF1E44] shadow-[0_0_8px_rgba(255,30,68,0.8)]" />
            <span>INTERACTIVE 3D EXPERIENCE</span>
          </div>
        </motion.div>
      </div>

      {/* Hero Footer: Metrics Strip */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3.5 pt-6 border-t border-white/[0.08] font-mono"
      >
        {profile.stats.map((stat, i) => (
          <div
            key={stat.label}
            className="p-3.5 rounded-2xl glass-panel flex flex-col gap-0.5 border-white/[0.06] hover:border-[#FF1E44]/40 transition-colors"
          >
            <span className="text-[10px] text-[#71717A] uppercase tracking-wider">
              {`0${i + 1} // ${stat.label}`}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-syne text-2xl sm:text-3xl font-extrabold text-[#F8FAFC]">
                {stat.value}
              </span>
              <span className="text-[11px] text-[#A1A1AA] font-sans truncate">
                {stat.subtext}
              </span>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
