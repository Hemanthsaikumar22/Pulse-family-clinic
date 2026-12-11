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

const HEADLINE_WORDS = ["Care", "That", "Moves", "With", "You."];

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
        if (imageInnerRef.current && sectionRef.current) {
          gsap.fromTo(
            imageInnerRef.current,
            { scale: 1.07 },
            {
              scale: 1,
              duration: 1.25,
              ease: "power3.out",
            }
          );
        }
        if (badgeRef.current && sectionRef.current) {
          gsap.to(badgeRef.current, {
            yPercent: -10,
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
      className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle architectural surface wash & custom animated vector graphics */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[85%] bg-gradient-to-b from-brand-light/75 via-brand-light/25 to-transparent"
        aria-hidden="true"
      />
      <HeroMedicalGraphics />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-brand-border bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-secondary backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-brand-primary" aria-hidden="true" />
              <span>Manikonda · Hyderabad</span>
            </motion.div>

            {/* Staggered Masked Editorial Headline */}
            <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-editorial text-brand-secondary sm:text-5xl lg:text-[3.75rem] xl:text-[4.35rem] leading-[1.03]">
              {HEADLINE_WORDS.map((word, index) => (
                <span key={word} className="inline-block overflow-hidden mr-[0.26em] pb-1">
                  <motion.span
                    className={`inline-block ${
                      word === "You." ? "text-brand-primary" : ""
                    }`}
                    initial={prefersReducedMotion ? undefined : { y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: prefersReducedMotion ? 0 : 0.07 * index,
                      ease: [0.19, 1, 0.22, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 0.36, ease: [0.19, 1, 0.22, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg"
            >
              Your trusted neighbourhood healthcare destination for consultations, diagnostics,
              nursing and everyday medical needs.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 0.45, ease: [0.19, 1, 0.22, 1] }}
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

            {/* Animated ECG Signature Divider */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: prefersReducedMotion ? 0 : 0.56 }}
              className="mt-10 border-t border-brand-border pt-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-xs text-brand-muted">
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

          {/* Right Editorial Photography Column with Parallax */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, clipPath: "inset(4% 4% 4% 4% round 2rem)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
              transition={{ duration: 0.85, delay: 0.16, ease: [0.19, 1, 0.22, 1] }}
              className="relative"
            >
              <div
                ref={imageWrapRef}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-4xl border border-brand-border bg-brand-light"
              >
                <div ref={imageInnerRef} className="relative h-full w-full">
                  <Image
                    src="/images/hero-consultation.jpg"
                    alt="Doctor consulting attentively with a patient at Pulse Family Clinic in Manikonda"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-brand-secondary/10 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Minimal Floating Attending Physician Card */}
              <motion.div
                ref={badgeRef}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.52, ease: [0.19, 1, 0.22, 1] }}
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 rounded-2xl border border-brand-border bg-white/95 px-5 py-4 backdrop-blur-md max-w-xs"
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
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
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
