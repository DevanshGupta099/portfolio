"use client";

import React, { useRef, useState, useEffect } from "react";
import { projects } from "@/lib/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

export function ProjectsRail() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const checkScrollState = () => {
    const el = trackRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 20);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);

    const maxScroll = scrollWidth - clientWidth;
    const progress = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
    setScrollProgress(progress);

    // Calculate approximate active card
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).clientWidth + 32
      : 500;
    const currentIndex = Math.min(
      projects.length - 1,
      Math.max(0, Math.round(scrollLeft / cardWidth))
    );
    setActiveProjectIndex(currentIndex);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const rAF = requestAnimationFrame(() => {
      checkScrollState();
    });

    el.addEventListener("scroll", checkScrollState, { passive: true });
    window.addEventListener("resize", checkScrollState);

    return () => {
      cancelAnimationFrame(rAF);
      el.removeEventListener("scroll", checkScrollState);
      window.removeEventListener("resize", checkScrollState);
    };
  }, []);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;

    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).clientWidth + 32
      : 550;

    const amount = direction === "left" ? -cardWidth : cardWidth;
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section id="projects" className="relative w-full py-20 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/[0.08] mb-10">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#FF1E44] uppercase tracking-widest mb-3">
            <span className="w-2 h-2 rounded-full bg-[#FF1E44] shadow-[0_0_8px_rgba(255,30,68,0.8)]" />
            <span>03 // FEATURED PROJECTS &amp; SYSTEMS</span>
          </div>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl text-[#F8FAFC] tracking-tight">
            Selected <span className="text-gradient-red">Featured Works.</span>
          </h2>
        </div>

        {/* Carousel Controls & Indicators */}
        <div className="flex items-center gap-4">
          <div className="font-mono text-xs text-[#A1A1AA] hidden sm:flex items-center gap-2">
            <span className="text-[#FF1E44] font-bold text-sm">
              0{activeProjectIndex + 1}
            </span>
            <span className="text-[#71717A]">/</span>
            <span>0{projects.length}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollByAmount("left")}
              disabled={!canScrollLeft}
              aria-label="Previous project"
              className={`w-11 h-11 rounded-full glass-panel flex items-center justify-center transition-all duration-300 ${
                canScrollLeft
                  ? "text-[#F8FAFC] hover:border-[#FF1E44] hover:text-[#FF1E44] cursor-pointer"
                  : "text-[#71717A] opacity-40 cursor-not-allowed"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => scrollByAmount("right")}
              disabled={!canScrollRight}
              aria-label="Next project"
              className={`w-11 h-11 rounded-full glass-panel flex items-center justify-center transition-all duration-300 ${
                canScrollRight
                  ? "text-[#F8FAFC] hover:border-[#FF1E44] hover:text-[#FF1E44] cursor-pointer"
                  : "text-[#71717A] opacity-40 cursor-not-allowed"
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Progress Track Bar */}
      <div className="w-full h-1 bg-white/[0.05] rounded-full mb-8 overflow-hidden">
        <div
          style={{ width: `${Math.max(15, scrollProgress)}%` }}
          className="h-full bg-gradient-to-r from-[#FF1E44] to-[#FB7185] shadow-[0_0_12px_#FF1E44] transition-all duration-150 rounded-full"
        />
      </div>

      {/* Horizontal Project Rail Container */}
      <div className="w-full relative">
        <div
          ref={trackRef}
          className="flex items-stretch gap-6 sm:gap-8 overflow-x-auto pb-8 pt-2 scroll-smooth no-scrollbar snap-x snap-mandatory"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {projects.map((project, index) => (
            <div key={project.slug} className="snap-start shrink-0">
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Swipe / Keyboard Hint */}
      <div className="flex items-center justify-between pt-4 font-mono text-xs text-[#71717A]">
        <span className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#FF1E44]" />
          <span>DRAG OR USE ARROWS TO BROWSE PROJECTS</span>
        </span>
        <span className="hidden sm:inline-block">6 FEATURED PROJECTS</span>
      </div>

    </section>
  );
}
