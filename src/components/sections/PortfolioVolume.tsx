"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ScrollChoreographer } from "@/components/core/ScrollChoreographer";
import { Chapter01Opening } from "@/components/sections/Chapter01Opening";
import { Chapter02Work } from "@/components/sections/Chapter02Work";
import { Chapter03Stack } from "@/components/sections/Chapter03Stack";
import { IntermissionBand } from "@/components/sections/IntermissionBand";
import { Chapter04Story } from "@/components/sections/Chapter04Story";
import { Chapter05Experience } from "@/components/sections/Chapter05Experience";
import { Chapter06Receipts } from "@/components/sections/Chapter06Receipts";
import { Chapter07Services } from "@/components/sections/Chapter07Services";
import { Chapter08Contact } from "@/components/sections/Chapter08Contact";
import { FooterColophon } from "@/components/layout/FooterColophon";
import { CrossedMarqueePair } from "@/components/ui/MarqueeRibbon";
import {
  InquiryModal,
  type InquiryServiceCategory,
} from "@/components/ui/InquiryModal";
import { portfolioData } from "@/data/portfolio";

export function PortfolioVolume() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedService, setSelectedService] =
    useState<InquiryServiceCategory>("Full stack build");

  const { hero, receipts, services } = portfolioData;
  const receiptMarqueeItems = receipts
    .slice(0, 6)
    .map((r) => `${r.rank} · ${r.projectBuilt}`);
  const serviceMarqueeItems = [
    ...services.map((s) => s.title),
    "Open to freelance",
  ];

  const openInquiry = useCallback(
    (service: InquiryServiceCategory = "Full stack build") => {
      setSelectedService(service);
      setInquiryOpen(true);
    },
    []
  );

  useEffect(() => {
    const handleOpenEvent = (event: Event) => {
      event.preventDefault();
      const custom = event as CustomEvent<{
        service?: InquiryServiceCategory;
      }>;
      openInquiry(custom.detail?.service ?? "Full stack build");
    };

    window.addEventListener("dg:open-inquiry", handleOpenEvent);
    return () => window.removeEventListener("dg:open-inquiry", handleOpenEvent);
  }, [openInquiry]);

  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <ScrollChoreographer />

      <Chapter01Opening onStartProject={() => openInquiry("Full stack build")} />

      <CrossedMarqueePair
        topItems={hero.marqueeStack}
        bottomItems={hero.marqueeTaglines}
        theme="ink-paper"
      />

      <Chapter02Work />

      <CrossedMarqueePair
        topItems={hero.marqueeStack}
        bottomItems={hero.marqueeTaglines}
        theme="paper-ink"
      />

      <Chapter03Stack />
      <IntermissionBand />
      <Chapter04Story />
      <Chapter05Experience
        onStartProject={() => openInquiry("Full stack build")}
      />
      <Chapter06Receipts />

      <CrossedMarqueePair
        topItems={receiptMarqueeItems}
        bottomItems={serviceMarqueeItems}
        theme="ink-paper"
      />

      <Chapter07Services
        onStartProject={(service) => openInquiry(service ?? "Full stack build")}
      />
      <Chapter08Contact
        onStartProject={() => openInquiry("Full stack build")}
      />
      <FooterColophon />

      <InquiryModal
        isOpen={inquiryOpen}
        defaultService={selectedService}
        onClose={() => setInquiryOpen(false)}
      />
    </main>
  );
}
