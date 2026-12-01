"use client";

import React, { useCallback, useEffect, useState } from "react";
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
import {
  InquiryModal,
  type InquiryServiceCategory,
} from "@/components/ui/InquiryModal";

export function PortfolioVolume() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedService, setSelectedService] =
    useState<InquiryServiceCategory>("Full stack build");

  const openInquiry = useCallback(
    (service: InquiryServiceCategory = "Full stack build") => {
      setSelectedService(service);
      setInquiryOpen(true);
    },
    []
  );

  // Support global custom-event triggers from nested buttons as fallback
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
    <main
      id="main"
      tabIndex={-1}
      className="min-h-screen text-[var(--ink-primary)] focus:outline-none"
    >
      <Chapter01Opening onStartProject={() => openInquiry("Full stack build")} />
      <Chapter02Work />
      <Chapter03Stack />
      <IntermissionBand />
      <Chapter04Story />
      <Chapter05Experience onStartProject={() => openInquiry("Full stack build")} />
      <Chapter06Receipts />
      <Chapter07Services
        onStartProject={(service) => openInquiry(service ?? "Full stack build")}
      />
      <Chapter08Contact onStartProject={() => openInquiry("Full stack build")} />
      <FooterColophon />

      <InquiryModal
        isOpen={inquiryOpen}
        defaultService={selectedService}
        onClose={() => setInquiryOpen(false)}
      />
    </main>
  );
}
