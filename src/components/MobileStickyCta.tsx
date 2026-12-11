"use client";

import React from "react";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

interface MobileStickyCtaProps {
  onBookClick: () => void;
}

export function MobileStickyCta({ onBookClick }: MobileStickyCtaProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-border bg-white/95 px-3 py-2.5 backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <a
          href={CLINIC_INFO.phoneHref}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-brand-border bg-brand-light px-3 text-xs font-semibold text-brand-secondary"
        >
          <Phone className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={CLINIC_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#128C7E]/30 bg-[#128C7E]/10 px-3 text-xs font-semibold text-[#0D6E63]"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onBookClick}
          className="inline-flex min-h-[44px] flex-[1.3] items-center justify-center gap-1.5 rounded-full bg-brand-secondary px-4 text-xs font-semibold text-white"
        >
          <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Book Visit</span>
        </button>
      </div>
    </div>
  );
}
