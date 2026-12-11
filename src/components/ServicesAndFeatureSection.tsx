"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/clinic";
import { AnimatedEcgLine, ServiceIcon } from "./ClinicGraphics";

interface ServicesAndFeatureSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const FEATURE_LINES = [
  { words: ["YOUR", "HEALTH"], accent: false },
  { words: ["IS", "NOT", "JUST", "A", "PRIORITY."], accent: false },
  { words: ["IT’S", "OUR", "PURPOSE."], accent: true },
];

export function ServicesAndFeatureSection({
  onSelectService,
}: ServicesAndFeatureSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const featureRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Masked line entrance
        gsap.from(".feature-reveal-line", {
          y: "105%",
          duration: 0.9,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: featureRef.current,
            start: "top 75%",
            once: true,
          },
        });

        // Progressive kinetic luminance scrub during scrolling
        gsap.fromTo(
          ".philosophy-kinetic-word",
          { opacity: 0.35 },
          {
            opacity: 1,
            stagger: 0.12,
            ease: "none",
            scrollTrigger: {
              trigger: featureRef.current,
              start: "top 75%",
              end: "center 42%",
              scrub: 0.7,
            },
          }
        );

        // Subtle horizontal kinetic drift on philosophy headline container
        gsap.fromTo(
          ".philosophy-drift",
          { x: 18 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: featureRef.current,
              start: "top bottom",
              end: "center center",
              scrub: 1,
            },
          }
        );
      });
    }, featureRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* 5. SERVICES SECTION */}
      <section
        id="services"
        className="relative overflow-hidden bg-brand-light/65 py-20 sm:py-28 border-t border-brand-border"
      >
        {/* Subtle ambient architectural background movement */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <motion.div
            className="absolute -top-32 -left-24 h-96 w-96 rounded-full border border-brand-primary/15"
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, 22, 0], y: [0, 14, 0], rotate: [0, 45, 0] }
            }
            transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full border border-brand-secondary/10"
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, -24, 0], y: [0, -16, 0] }
            }
            transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                  Clinical &amp; Everyday Care
                </p>
              </div>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-editorial text-brand-secondary sm:text-4xl lg:text-[2.75rem] leading-[1.1]">
                Healthcare Services Under One Roof.
              </h2>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.1 }}
              className="max-w-sm text-sm leading-relaxed text-brand-muted"
            >
              Select any service below to request an appointment or enquire with our clinic desk.
            </motion.p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, index) => {
              const isHovered = hoveredId === service.id;
              return (
                <motion.button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  onMouseEnter={() => setHoveredId(service.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(service.id)}
                  onBlur={() => setHoveredId(null)}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : (index % 4) * 0.07,
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-brand-border bg-white p-6 text-left transition-colors duration-300 hover:border-brand-primary/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                >
                  {/* Subtle top hairline accent on hover */}
                  <span
                    className={`pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full bg-brand-primary transition-all duration-300 ${
                      isHovered ? "opacity-100 scale-x-100" : "opacity-0 scale-x-50"
                    }`}
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light border border-brand-border transition-colors duration-300 group-hover:bg-brand-primary/10 group-hover:border-brand-primary/35">
                        <ServiceIcon
                          id={service.id}
                          className="h-7 w-7"
                          isHovered={isHovered}
                        />
                      </div>
                      <span className="rounded-full bg-brand-light px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-secondary/80 transition-colors group-hover:bg-brand-primary/10 group-hover:text-brand-secondary">
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-heading text-lg font-bold tracking-tight text-brand-secondary group-hover:text-brand-primary transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-brand-border/70 pt-4 text-xs font-semibold text-brand-secondary">
                    <span className="group-hover:text-brand-primary transition-colors">
                      Book this service
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-light text-brand-secondary transition-all duration-300 group-hover:bg-brand-primary group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. PHILOSOPHY / FEATURE GRAPHIC SECTION */}
      <section
        ref={featureRef}
        aria-label="Clinic Purpose Statement"
        className="relative overflow-hidden bg-brand-secondary py-24 sm:py-32 text-white"
      >
        {/* Subtle counter-rotating circular motion graphics */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <motion.svg
            viewBox="0 0 800 800"
            fill="none"
            className="absolute -right-44 top-1/2 h-[560px] w-[560px] -translate-y-1/2 opacity-25"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="400" cy="400" r="360" stroke="#00B2C6" strokeWidth="1" />
            <circle
              cx="400"
              cy="400"
              r="285"
              stroke="#FFFFFF"
              strokeWidth="1"
              strokeDasharray="6 12"
            />
            <circle cx="400" cy="40" r="5" fill="#00B2C6" />
          </motion.svg>

          <motion.svg
            viewBox="0 0 500 500"
            fill="none"
            className="hidden md:block absolute -right-20 top-1/2 h-[340px] w-[340px] -translate-y-1/2 opacity-20"
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="250" cy="250" r="190" stroke="#00B2C6" strokeWidth="1.5" strokeDasharray="4 8" />
            <path d="M250 140V360M140 250H360" stroke="#00B2C6" strokeWidth="1" strokeOpacity="0.55" />
          </motion.svg>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl philosophy-drift">
            <div className="mb-8 flex items-center gap-4">
              <span className="inline-block h-px w-10 bg-brand-primary" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
                Our Clinical Philosophy
              </span>
            </div>

            <h2 className="font-heading text-3xl font-extrabold uppercase tracking-editorial leading-[1.04] sm:text-5xl lg:text-6xl xl:text-[4.35rem]">
              {FEATURE_LINES.map((line, lineIdx) => (
                <span key={lineIdx} className="block overflow-hidden pb-1">
                  <span className="feature-reveal-line block">
                    {line.words.map((word, wIdx) => (
                      <span
                        key={`${lineIdx}-${wIdx}`}
                        className={`philosophy-kinetic-word inline-block mr-[0.24em] ${
                          line.accent ? "text-brand-primary" : "text-white"
                        }`}
                      >
                        {word}
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </h2>

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6 border-t border-white/15 pt-8">
              <AnimatedEcgLine
                className="h-12 w-full max-w-sm"
                strokeColor="#00B2C6"
                secondaryColor="rgba(255, 255, 255, 0.16)"
                showBaselineTicks
                duration={3}
              />
              <p className="max-w-md text-sm leading-relaxed text-white/75">
                Designed around calm clinical guidance, accessible diagnostics, and reliable
                everyday medical support for households across Manikonda.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
