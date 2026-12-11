"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

const CARE_COMMITMENTS = [
  {
    id: "attentive-listening",
    tag: "Consultation Standard",
    title: "Unhurried Conversations & Clear Guidance",
    detail:
      "Every consultation with Dr. Akhila Priyadarshini Botcha (M.B.B.S.) is focused on listening carefully, answering family questions in plain language, and avoiding rushed visits.",
  },
  {
    id: "integrated-convenience",
    tag: "Neighbourhood Access",
    title: "Consultations, Nursing, Lab & Pharmacy Together",
    detail:
      "Instead of coordinating separate stops across Hyderabad, families in Panchavati Colony and Manikonda can complete consultations, injections, dressings, diagnostics, and prescriptions in one calm visit.",
  },
  {
    id: "home-support",
    tag: "Home Sample Collection",
    title: "Diagnostic Collection at Your Doorstep",
    detail:
      "For elders, working professionals, and families preferring testing at home, trained sample collection brings routine lab investigations directly to households in and around Manikonda.",
  },
  {
    id: "evening-availability",
    tag: "Working Hours",
    title: "Open Until 9:00 PM, Monday to Saturday",
    detail:
      "Extended evening hours ensure you can see your family physician after school or work hours without delaying care.",
  },
];

export function PatientFeedbackSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const prev = () =>
    setActiveIndex((i) => (i - 1 + CARE_COMMITMENTS.length) % CARE_COMMITMENTS.length);
  const next = () =>
    setActiveIndex((i) => (i + 1) % CARE_COMMITMENTS.length);

  const current = CARE_COMMITMENTS[activeIndex];

  return (
    <section
      aria-label="Patient Experience and Feedback"
      className="border-t border-brand-border bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Header & Controls */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                Patient Experience
              </p>
            </div>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-editorial text-brand-secondary sm:text-4xl leading-[1.12]">
              Designed Around Trust &amp; Patient Comfort.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-muted">
              Explore the clinical standards guiding every visit, or check verified patient
              feedback directly on Google Maps.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous care commitment"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-white text-brand-secondary transition-colors hover:border-brand-primary hover:text-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next care commitment"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-white text-brand-secondary transition-colors hover:border-brand-primary hover:text-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={CLINIC_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-light px-5 py-2.5 text-xs font-semibold text-brand-secondary transition-colors hover:border-brand-primary hover:bg-white"
              >
                <MapPin className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                <span>View on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-brand-muted" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Smooth Horizontal Carousel Card */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-brand-border bg-brand-light p-7 sm:p-10">
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="rounded-md border border-brand-border bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
                  {current.tag}
                </span>
                <span className="font-heading text-xs font-bold tracking-[0.18em] text-brand-muted">
                  0{activeIndex + 1} / 0{CARE_COMMITMENTS.length}
                </span>
              </div>

              <div className="min-h-[150px] sm:min-h-[135px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.32, ease: [0.19, 1, 0.22, 1] }}
                  >
                    <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-brand-secondary">
                      {current.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-brand-muted">
                      {current.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Progress Indicator Dots */}
              <div className="mt-8 flex items-center gap-2 border-t border-brand-border pt-5">
                {CARE_COMMITMENTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${item.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-8 bg-brand-primary"
                        : "w-3 bg-brand-border hover:bg-brand-primary/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
