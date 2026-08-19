"use client";

import React, { useState } from "react";
import { profile } from "@/lib/data/profile";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Terminal,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!formData.name.trim()) {
      errs.name = "Your name is required.";
    } else if (formData.name.trim().length < 2) {
      errs.name = "Name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      errs.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please specify a valid email address.";
    }

    if (!formData.message.trim()) {
      errs.message = "Message cannot be empty.";
    } else if (formData.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative w-full py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#FF1E44] uppercase tracking-widest mb-3">
            <span className="w-2 h-2 rounded-full bg-[#FF1E44] shadow-[0_0_8px_rgba(255,30,68,0.8)]" />
            <span>05 // CONTACT &amp; GET IN TOUCH</span>
          </div>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl text-[#F8FAFC] tracking-tight">
            Let&apos;s Build Something <span className="text-gradient-red">Exceptional.</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-[#A1A1AA] max-w-xs md:text-right">
          OPEN FOR COLLABORATION
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-14 items-start">
        
        {/* Left Column: Direct Channels & Signal Metadata */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <p className="font-space font-medium text-2xl sm:text-3xl text-[#F8FAFC] leading-snug">
              &ldquo;Available for high-impact full-stack, applied AI, and software engineering roles.&rdquo;
            </p>
            <p className="font-sans text-sm text-[#A1A1AA] mt-4 leading-relaxed">
              Whether discussing an open engineering role, full-stack architecture, AI workflows, or technical consulting — feel free to send a message.
            </p>
          </div>

          {/* Contact Direct Links */}
          <div className="flex flex-col gap-4 font-mono text-xs">
            
            <a
              href={`mailto:${profile.contact.email}`}
              data-cursor-text="Email"
              className="flex items-center justify-between p-4.5 rounded-2xl glass-panel hover:border-[#FF1E44]/60 hover:shadow-[0_0_25px_rgba(255,30,68,0.2)] transition-all duration-300 group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#070709] border border-white/[0.1] flex items-center justify-center text-[#FF1E44]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[#A1A1AA] text-[11px] uppercase font-bold block">Email Address</span>
                  <span className="text-[#F8FAFC] text-sm font-bold group-hover:text-[#FF1E44] transition-colors">
                    {profile.contact.email}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#FF1E44] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-text="LinkedIn"
              className="flex items-center justify-between p-4.5 rounded-2xl glass-panel hover:border-[#FB7185]/60 hover:shadow-[0_0_25px_rgba(251,113,133,0.2)] transition-all duration-300 group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#070709] border border-white/[0.1] flex items-center justify-center text-[#FB7185]">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[#A1A1AA] text-[11px] uppercase font-bold block">LinkedIn Profile</span>
                  <span className="text-[#F8FAFC] text-sm font-bold group-hover:text-[#FB7185] transition-colors">
                    linkedin.com/in/devansh-gupta
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#FB7185] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-text="GitHub"
              className="flex items-center justify-between p-4.5 rounded-2xl glass-panel hover:border-[#FF1E44]/60 hover:shadow-[0_0_25px_rgba(255,30,68,0.2)] transition-all duration-300 group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#070709] border border-white/[0.1] flex items-center justify-center text-[#F8FAFC]">
                  <GithubIcon className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[#A1A1AA] text-[11px] uppercase font-bold block">GitHub Profile</span>
                  <span className="text-[#F8FAFC] text-sm font-bold group-hover:text-[#FF1E44] transition-colors">
                    github.com/DevanshGupta099
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#FF1E44] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            <div className="flex items-center gap-3 p-4.5 rounded-2xl glass-panel text-[#CBD5E1] text-xs">
              <MapPin className="w-4 h-4 text-[#FF1E44]" />
              <span>Location: {profile.location} ({profile.timezone})</span>
            </div>

          </div>
        </div>

        {/* Right Column: Clean Professional Form */}
        <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl glass-panel border-white/[0.1] shadow-2xl relative">
          
          <div className="flex items-center justify-between pb-6 border-b border-white/[0.08] mb-6 font-mono text-xs text-[#A1A1AA]">
            <div className="flex items-center gap-2 text-[#FF1E44]">
              <Terminal className="w-4 h-4" />
              <span className="font-bold">SEND A MESSAGE</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF1E44] shadow-[0_0_8px_rgba(255,30,68,0.8)]" />
              <span className="text-[#FF1E44] font-bold">READY</span>
            </div>
          </div>

          {isSubmitted ? (
            <div className="py-12 flex flex-col items-center justify-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#FF1E44]/10 border border-[#FF1E44]/50 flex items-center justify-center text-[#FF1E44] shadow-[0_0_30px_rgba(255,30,68,0.3)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-syne font-bold text-2xl text-[#F8FAFC]">
                Message Sent Successfully!
              </h3>
              <p className="font-sans text-sm text-[#CBD5E1] max-w-sm leading-relaxed">
                Thank you for reaching out. Devansh will review your message and get back to you promptly.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-4 px-7 py-3.5 rounded-full glass-panel font-mono text-xs font-bold text-[#F8FAFC] hover:border-[#FF1E44] transition-colors cursor-pointer"
              >
                SEND ANOTHER MESSAGE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              
              {/* Row: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2.5">
                  <label htmlFor="name" className="font-mono text-xs sm:text-sm text-[#F1F5F9] font-bold flex items-center justify-between tracking-wide">
                    <span>YOUR NAME <span className="text-[#FF1E44]">*</span></span>
                    {errors.name && (
                      <span className="text-[#FDA4AF] text-xs font-semibold flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                      </span>
                    )}
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#121016] border ${
                      errors.name ? "border-[#FF1E44] ring-1 ring-[#FF1E44]" : "border-white/[0.14]"
                    } text-[#FFFFFF] placeholder-[#94A3B8] font-sans text-sm focus:outline-none focus:border-[#FF1E44] focus:ring-1 focus:ring-[#FF1E44] focus:shadow-[0_0_20px_rgba(255,30,68,0.25)] transition-all`}
                  />
                </div>

                <div className="flex flex-col gap-2.5">
                  <label htmlFor="email" className="font-mono text-xs sm:text-sm text-[#F1F5F9] font-bold flex items-center justify-between tracking-wide">
                    <span>EMAIL ADDRESS <span className="text-[#FF1E44]">*</span></span>
                    {errors.email && (
                      <span className="text-[#FDA4AF] text-xs font-semibold flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                      </span>
                    )}
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#121016] border ${
                      errors.email ? "border-[#FF1E44] ring-1 ring-[#FF1E44]" : "border-white/[0.14]"
                    } text-[#FFFFFF] placeholder-[#94A3B8] font-sans text-sm focus:outline-none focus:border-[#FF1E44] focus:ring-1 focus:ring-[#FF1E44] focus:shadow-[0_0_20px_rgba(255,30,68,0.25)] transition-all`}
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2.5">
                <label htmlFor="subject" className="font-mono text-xs sm:text-sm text-[#F1F5F9] font-bold tracking-wide">
                  SUBJECT / TOPIC
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Software Engineering Role / Project Inquiry"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#121016] border border-white/[0.14] text-[#FFFFFF] placeholder-[#94A3B8] font-sans text-sm focus:outline-none focus:border-[#FF1E44] focus:ring-1 focus:ring-[#FF1E44] focus:shadow-[0_0_20px_rgba(255,30,68,0.25)] transition-all"
                />
              </div>

              {/* Message Payload */}
              <div className="flex flex-col gap-2.5">
                <label htmlFor="message" className="font-mono text-xs sm:text-sm text-[#F1F5F9] font-bold flex items-center justify-between tracking-wide">
                  <span>YOUR MESSAGE <span className="text-[#FF1E44]">*</span></span>
                  {errors.message && (
                    <span className="text-[#FDA4AF] text-xs font-semibold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                    </span>
                  )}
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Provide details about your project, role, or inquiry..."
                  className={`w-full px-4 py-3.5 rounded-xl bg-[#121016] border ${
                    errors.message ? "border-[#FF1E44] ring-1 ring-[#FF1E44]" : "border-white/[0.14]"
                  } text-[#FFFFFF] placeholder-[#94A3B8] font-sans text-sm focus:outline-none focus:border-[#FF1E44] focus:ring-1 focus:ring-[#FF1E44] focus:shadow-[0_0_20px_rgba(255,30,68,0.25)] transition-all resize-none`}
                />
              </div>

              {/* Submit CTA */}
              <MagneticButton strength={0.2} className="w-full">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FF1E44] via-[#E11D48] to-[#9F1239] text-[#FFFFFF] font-mono text-sm font-extrabold tracking-widest hover:shadow-[0_0_35px_rgba(255,30,68,0.5)] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      <span>SENDING MESSAGE...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>SEND MESSAGE</span>
                    </>
                  )}
                </button>
              </MagneticButton>

            </form>
          )}

        </div>

      </div>

      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#71717A]">
        <div className="flex items-center gap-2">
          <span className="text-[#F8FAFC] font-bold">DEVANSH GUPTA</span>
          <span>·</span>
          <span>FULL-STACK DEVELOPER &amp; SOFTWARE ENGINEER</span>
        </div>
        <div className="flex items-center gap-4 text-[#A1A1AA]">
          <span>NEXT.JS 15</span>
          <span>·</span>
          <span>TYPESCRIPT</span>
          <span>·</span>
          <span>THREE.JS &amp; GSAP</span>
        </div>
      </div>
    </section>
  );
}
