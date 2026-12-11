"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CalendarCheck, MapPin, Clock } from "lucide-react";
import { AnimatedEcgLine, HeroMedicalGraphics } from "./ClinicGraphics";
import { CLINIC_INFO } from "@/data/clinic";

interface HeroSectionProps {
  onBookClick: () => void;
}

const LEAD_WORDS = ["Care", "That", "Moves", "With"];
const ACCENT_CHARS = ["Y", "o", "u", "."];

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (imageWrapRef.current && sectionRef.current) {
          gsap.to(imageWrapRef.current, {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.1,
            },
          });
        }
        if (imageInnerRef.current) {
          gsap.fromTo(
            imageInnerRef.current,
            { scale: 1.07 },
            {
              scale: 1,
              duration: 1.2,
              delay: 0.35,
              ease: "power3.out",
            }
          );
        }
        if (badgeRef.current && sectionRef.current) {
          gsap.to(badgeRef.current, {
            yPercent: -9,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.1,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleExploreServices = () => {
    const el = document.querySelector("#services");
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-brand-light pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
    >
      {/* 1. Background appears smoothly + custom geometric medical graphics */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-light via-white/70 to-white"
        aria-hidden="true"
      />

      {/* Slowly moving curved architectural line */}
      <div className="pointer-events-none absolute inset-x-0 top-16 overflow-hidden opacity-45" aria-hidden="true">
        <motion.svg
          viewBox="0 0 1440 220"
          fill="none"
          className="w-full min-w-[960px]"
          animate={prefersReducedMotion ? undefined : { x: [-18, 18, -18] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M-60 150 C 320 40, 680 210, 1080 95 C 1260 42, 1380 80, 1500 50"
            stroke="#00B2C6"
            strokeOpacity="0.24"
            strokeWidth="1.25"
          />
          <path
            d="M-60 175 C 340 70, 720 225, 1120 120 C 1290 74, 1390 108, 1500 84"
            stroke="#214184"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeDasharray="5 7"
          />
        </motion.svg>
      </div>

      <HeroMedicalGraphics />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-brand-border bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-secondary backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-brand-primary" aria-hidden="true" />
              <span>Manikonda · Hyderabad</span>
            </motion.div>

            {/* 2. Word-by-word reveal + character-level animation on "You." */}
            <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-editorial text-brand-secondary sm:text-5xl lg:text-[3.75rem] xl:text-[4.35rem] leading-[1.04]">
              {LEAD_WORDS.map((word, index) => (
                <span key={word} className="inline-block overflow-hidden mr-[0.26em] pb-1">
                  <motion.span
                    className="inline-block"
                    initial={prefersReducedMotion ? undefined : { y: "112%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.68,
                      delay: prefersReducedMotion ? 0 : 0.12 + 0.075 * index,
                      ease: [0.19, 1, 0.22, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              <span className="inline-flex overflow-hidden pb-1 text-brand-primary" aria-label="You.">
                {ACCENT_CHARS.map((char, cIdx) => (
                  <motion.span
                    key={`${char}-${cIdx}`}
                    className="inline-block"
                    initial={prefersReducedMotion ? undefined : { y: "115%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.58,
                      delay: prefersReducedMotion ? 0 : 0.44 + 0.045 * cIdx,
                      ease: [0.19, 1, 0.22, 1],
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>

            {/* 3. Description fades in */}
            <motion.p
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 0.54, ease: [0.19, 1, 0.22, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg"
            >
              Your trusted neighbourhood healthcare destination for consultations, diagnostics,
              nursing and everyday medical needs.
            </motion.p>

            {/* 4. CTA buttons appear with slight upward motion */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.64, ease: [0.19, 1, 0.22, 1] }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <motion.button
                type="button"
                onClick={onBookClick}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-secondary px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={handleExploreServices}
                whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-brand-border bg-white px-7 py-4 text-sm font-semibold text-brand-secondary transition-colors hover:border-brand-primary hover:bg-brand-light focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
              >
                <span>Explore Our Services</span>
                <ArrowRight
                  className="h-4 w-4 text-brand-primary transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>
            </motion.div>

            {/* Calibrated ECG Signature Strip */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: prefersReducedMotion ? 0 : 0.74 }}
              className="mt-10 border-t border-brand-border pt-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-brand-muted">
                  <span className="inline-flex items-center gap-1.5 font-medium text-brand-text">
                    <Clock className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                    {CLINIC_INFO.timings.days}, {CLINIC_INFO.timings.hours}
                  </span>
                  <span className="hidden sm:inline text-brand-border">|</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                    Panchavati Colony
                  </span>
                </div>
                <AnimatedEcgLine className="h-9 w-44 shrink-0" showBaselineTicks />
              </div>
            </motion.div>
          </div>

          {/* 5. Doctor/clinic imagery reveals with smooth clipping animation */}
          <div className="lg:col-span-6">
            <motion.div
              initial={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0.5, clipPath: "inset(8% 0% 8% 0% round 1.25rem)" }
              }
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 1.25rem)" }}
              transition={{ duration: 0.95, delay: 0.34, ease: [0.19, 1, 0.22, 1] }}
              className="relative"
            >
              <div
                ref={imageWrapRef}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-brand-border bg-white"
              >
                <div ref={imageInnerRef} className="relative h-full w-full">
                  <Image
                    src="/images/hero-consultation.jpg"
                    alt="Doctor consulting attentively with a patient at Pulse Family Clinic in Manikonda"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-brand-secondary/10 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Minimal Attending Physician Card */}
              <motion.div
                ref={badgeRef}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.68, ease: [0.19, 1, 0.22, 1] }}
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 rounded-xl border border-brand-border bg-white/95 px-5 py-4 backdrop-blur-md max-w-xs"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
                      Attending Physician
                    </p>
                    <p className="mt-0.5 font-heading text-sm font-bold text-brand-secondary">
                      {CLINIC_INFO.doctor.name}
                    </p>
                    <p className="text-xs text-brand-muted">
                      {CLINIC_INFO.doctor.qualification}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M3 12H7L9.5 6L13 18L15.5 10L17.5 12H21"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
