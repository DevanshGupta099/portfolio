"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "./MagneticButton";
import { Menu, X, ArrowUpRight, Terminal, Sparkles } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const NAV_LINKS = [
  { name: "About", href: "#about", index: "01" },
  { name: "Skills", href: "#skills", index: "02" },
  { name: "Projects", href: "#projects", index: "03" },
  { name: "Certifications", href: "#achievements", index: "04" },
  { name: "Contact", href: "#contact", index: "05" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const { scrollTo } = useSmoothScroll();

  // Live New Delhi clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setCurrentTime(now.toLocaleTimeString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Smooth scroll handler for nav items
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const targetId = href.replace("#", "");

      // Instant active indicator update
      setActiveSection(targetId === "hero" ? "" : targetId);
      setMobileMenuOpen(false);

      scrollTo(href, {
        offset: href === "#hero" ? 0 : -70,
        duration: 1.3,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      if (typeof window !== "undefined") {
        window.history.pushState(null, "", href);
      }
    },
    [scrollTo]
  );

  // Scroll listener for active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 40);

      const sections = ["about", "skills", "projects", "achievements", "contact"];

      // Top of page / Hero section
      if (scrollY < 180) {
        setActiveSection("");
        return;
      }

      // Check bottom of page for Contact
      if (
        window.innerHeight + Math.round(scrollY) >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection("contact");
        return;
      }

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop - 120;
          if (scrollY >= top) {
            setActiveSection(section);
            return;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-5 transition-all duration-300 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        
        {/* Identity Capsule */}
        <MagneticButton strength={0.2}>
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            aria-label="Return to top"
            className="group flex items-center gap-3 px-4 py-2 rounded-full glass-panel hover:border-[#FF1E44]/50 transition-all duration-300 shadow-2xl"
          >
            {/* Live Indicator Beacon */}
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF1E44] opacity-70"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF1E44] shadow-[0_0_10px_rgba(255,30,68,0.9)]"></span>
            </span>

            <div className="flex items-center gap-2">
              <span className="font-syne font-extrabold text-sm tracking-wide text-[#F8FAFC] group-hover:text-[#FF1E44] transition-colors">
                DEVANSH GUPTA
              </span>
            </div>

            {currentTime && (
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-[#E2E8F0] ml-1">
                <span className="text-[#A1A1AA] text-[10px] font-semibold">IST</span>
                <span className="font-bold text-[#F8FAFC] tracking-wider">{currentTime}</span>
              </div>
            )}
          </a>
        </MagneticButton>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className={`hidden lg:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border transition-all duration-300 backdrop-blur-xl shadow-2xl ${
            isScrolled
              ? "bg-[#0E0C10]/95 border-white/[0.12] shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
              : "bg-[#0E0C10]/70 border-white/[0.08]"
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <MagneticButton key={link.name} strength={0.25}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-4 py-1.5 rounded-full font-mono text-xs tracking-wider transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? "text-[#FFFFFF] font-bold"
                      : "text-[#A1A1AA] hover:text-[#FFFFFF] hover:bg-white/[0.04]"
                  }`}
                >
                  <span className={`text-[9px] ${isActive ? "text-[#FF1E44]" : "text-[#71717A]"}`}>
                    {link.index}
                  </span>
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF1E44]/20 to-[#E11D48]/20 border border-[#FF1E44]/60 shadow-[0_0_15px_rgba(255,30,68,0.35)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </MagneticButton>
            );
          })}
        </nav>

        {/* Right Action: Contact CTA */}
        <div className="flex items-center gap-3">
          <MagneticButton strength={0.2} className="hidden sm:inline-block">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="group relative flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF1E44] to-[#E11D48] text-[#FFFFFF] font-mono text-xs font-bold tracking-wider hover:shadow-[0_0_25px_rgba(255,30,68,0.6)] transition-all duration-300"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </MagneticButton>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full glass-panel text-[#F8FAFC] hover:border-[#FF1E44] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mt-3 p-6 rounded-2xl bg-[#0E0C10]/95 border border-white/[0.12] backdrop-blur-2xl shadow-2xl pointer-events-auto max-w-md mx-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-4 font-mono text-xs text-[#A1A1AA]">
              <span className="flex items-center gap-1.5 text-[#FF1E44] font-bold">
                <Terminal className="w-3.5 h-3.5" />
                <span>NAVIGATION</span>
              </span>
              <span>BANGALORE · IST</span>
            </div>

            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`flex items-center justify-between p-3.5 rounded-xl transition-all duration-200 group ${
                      isActive
                        ? "bg-[#FF1E44]/15 border border-[#FF1E44]/40 text-[#FFFFFF]"
                        : "hover:bg-white/[0.04] text-[#F8FAFC]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#FF1E44] font-bold">
                        {link.index}
                      </span>
                      <span className="font-syne text-lg font-bold">
                        {link.name}
                      </span>
                    </div>
                    <ArrowUpRight className={`w-4 h-4 transition-all ${
                      isActive
                        ? "text-[#FF1E44] translate-x-0.5 -translate-y-0.5"
                        : "text-[#71717A] group-hover:text-[#FF1E44] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    }`} />
                  </a>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.08]">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="w-full text-center block py-3.5 rounded-xl bg-gradient-to-r from-[#FF1E44] to-[#E11D48] text-[#FFFFFF] font-mono text-xs font-bold tracking-wider hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(255,30,68,0.4)]"
              >
                GET IN TOUCH
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
