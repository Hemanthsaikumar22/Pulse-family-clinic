"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, Phone } from "lucide-react";
import { AppointmentForm } from "./AppointmentForm";
import { CLINIC_INFO } from "@/data/clinic";

interface AppointmentModalProps {
  isOpen: boolean;
  selectedService?: string;
  onClose: () => void;
}

export function AppointmentModal({
  isOpen,
  selectedService,
  onClose,
}: AppointmentModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appointment-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-text/45 backdrop-blur-sm"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-brand-border pb-4 mb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
                  Pulse Family Clinic · Manikonda
                </p>
                <h2
                  id="appointment-modal-title"
                  className="mt-1 font-heading text-2xl font-bold tracking-tight text-brand-secondary"
                >
                  Book Your Visit
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-border text-brand-muted transition-colors hover:border-brand-primary hover:text-brand-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <AppointmentForm
              defaultService={selectedService || "Doctor Consultation"}
              compact
              onSuccessDone={onClose}
            />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-brand-border pt-4 text-xs text-brand-muted">
              <span>
                {CLINIC_INFO.timings.days} · {CLINIC_INFO.timings.hours}
              </span>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-brand-secondary hover:text-brand-primary"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
