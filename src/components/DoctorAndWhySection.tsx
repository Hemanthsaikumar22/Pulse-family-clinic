"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CalendarCheck, Clock, MapPin, Award } from "lucide-react";
import { CLINIC_INFO, WHY_CHOOSE_US } from "@/data/clinic";

interface DoctorAndWhySectionProps {
  onBookClick: () => void;
}

function WhyIllustration({
  id,
  hovered,
}: {
  id: string;
  hovered: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const active = hovered && !prefersReducedMotion;

  switch (id) {
    case "patient-centred":
      return (
        <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9" aria-hidden="true">
          <circle cx="20" cy="20" r="18" stroke="#D9ECF2" strokeWidth="1.2" />
          <path
            d="M20 30C20 30 10 24 10 16.5C10 13.4624 12.4624 11 15.5 11C17.38 11 19.04 11.94 20 13.38C20.96 11.94 22.62 11 24.5 11C27.5376 11 30 13.4624 30 16.5C30 24 20 30 20 30Z"
            stroke="#214184"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <motion.path
            d="M15.5 18.5H17.8L19.1 15.5L20.7 21.5L22 18.5H24.5"
            stroke="#00B2C6"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="40"
            animate={active ? { strokeDashoffset: [30, 0] } : { strokeDashoffset: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        </svg>
      );
    case "convenient-healthcare":
      return (
        <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9" aria-hidden="true">
          <circle cx="20" cy="20" r="18" stroke="#D9ECF2" strokeWidth="1.2" />
          <circle cx="20" cy="20" r="10.5" stroke="#214184" strokeWidth="1.75" />
          <motion.path
            d="M20 14V20L24.2 22.5"
            stroke="#00B2C6"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={active ? { rotate: 18 } : { rotate: 0 }}
            style={{ originX: "20px", originY: "20px" }}
            transition={{ duration: 0.35 }}
          />
        </svg>
      );
    case "comprehensive-services":
      return (
        <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9" aria-hidden="true">
          <circle cx="20" cy="20" r="18" stroke="#D9ECF2" strokeWidth="1.2" />
          <rect x="10.5" y="10.5" width="8" height="8" rx="2" stroke="#214184" strokeWidth="1.75" />
          <motion.rect
            x="21.5"
            y="10.5"
            width="8"
            height="8"
            rx="2"
            stroke="#00B2C6"
            strokeWidth="1.75"
            animate={active ? { x: 1, y: -1 } : { x: 0, y: 0 }}
            transition={{ duration: 0.25 }}
          />
          <motion.rect
            x="10.5"
            y="21.5"
            width="8"
            height="8"
            rx="2"
            stroke="#00B2C6"
            strokeWidth="1.75"
            animate={active ? { x: -1, y: 1 } : { x: 0, y: 0 }}
            transition={{ duration: 0.25 }}
          />
          <rect x="21.5" y="21.5" width="8" height="8" rx="2" stroke="#214184" strokeWidth="1.75" />
        </svg>
      );
    case "dedicated-support":
    default:
      return (
        <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9" aria-hidden="true">
          <circle cx="20" cy="20" r="18" stroke="#D9ECF2" strokeWidth="1.2" />
          <circle cx="20" cy="20" r="10.5" stroke="#214184" strokeWidth="1.75" />
          <motion.path
            d="M20 15V25M15 20H25"
            stroke="#00B2C6"
            strokeWidth="2"
            strokeLinecap="round"
            animate={active ? { scale: 1.15 } : { scale: 1 }}
            style={{ originX: "20px", originY: "20px" }}
            transition={{ duration: 0.28 }}
          />
        </svg>
      );
  }
}

export function DoctorAndWhySection({ onBookClick }: DoctorAndWhySectionProps) {
  const doctorRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitInnerRef = useRef<HTMLDivElement>(null);
  const whyRef = useRef<HTMLElement>(null);
  const connectingLineRef = useRef<SVGLineElement>(null);
  const [hoveredWhy, setHoveredWhy] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (portraitWrapRef.current && doctorRef.current) {
          gsap.fromTo(
            portraitWrapRef.current,
            { clipPath: "inset(8% 0% 8% 0% round 1.25rem)", opacity: 0.85 },
            {
              clipPath: "inset(0% 0% 0% 0% round 1.25rem)",
              opacity: 1,
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: doctorRef.current,
                start: "top 75%",
                once: true,
              },
            }
          );
        }
        if (portraitInnerRef.current && doctorRef.current) {
          gsap.fromTo(
            portraitInnerRef.current,
            { scale: 1.06, y: 12 },
            {
              scale: 1,
              y: -12,
              ease: "none",
              scrollTrigger: {
                trigger: doctorRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            }
          );
        }
        if (whyRef.current) {
          gsap.from(".why-card-item", {
            y: 26,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: whyRef.current,
              start: "top 78%",
              once: true,
            },
          });
          if (connectingLineRef.current) {
            gsap.fromTo(
              connectingLineRef.current,
              { strokeDashoffset: 1200 },
              {
                strokeDashoffset: 0,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: whyRef.current,
                  start: "top 75%",
                  once: true,
                },
              }
            );
          }
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* OUR DOCTOR */}
      <section id="doctor" ref={doctorRef} className="relative overflow-hidden bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Portrait Composition */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <motion.svg
                  viewBox="0 0 240 240"
                  fill="none"
                  className="hidden sm:block pointer-events-none absolute -top-10 -right-10 h-44 w-44 z-0"
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
                  aria-hidden="true"
                >
                  <circle
                    cx="120"
                    cy="120"
                    r="106"
                    stroke="#00B2C6"
                    strokeOpacity="0.24"
                    strokeWidth="1.2"
                    strokeDasharray="6 8"
                  />
                  <circle cx="120" cy="14" r="4" fill="#00B2C6" />
                </motion.svg>

                <div
                  ref={portraitWrapRef}
                  className="group relative z-10 aspect-[3/4] w-full overflow-hidden rounded-2xl border border-brand-border bg-brand-light"
                >
                  <div ref={portraitInnerRef} className="relative h-full w-full">
                    <Image
                      src="/images/doctor-portrait.jpg"
                      alt={`${CLINIC_INFO.doctor.name}, ${CLINIC_INFO.doctor.qualification} at Pulse Family Clinic`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-secondary/20 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Floating Qualification Graphic Badge */}
                <motion.div
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                  transition={{
                    y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.6 },
                  }}
                  className="relative z-20 -mt-10 mx-4 sm:mx-5 rounded-xl border border-brand-border bg-white/95 px-5 py-4 backdrop-blur-md"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
                        Qualification
                      </p>
                      <p className="mt-0.5 font-heading text-lg font-extrabold text-brand-secondary">
                        {CLINIC_INFO.doctor.qualification}
                      </p>
                    </div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-brand-border bg-brand-light text-brand-secondary">
                      <Award className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Doctor Profile Hierarchy */}
            <div className="lg:col-span-7">
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
              >
                <div className="inline-flex items-center gap-3">
                  <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                    Our Doctor
                  </p>
                </div>

                <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-editorial text-brand-secondary sm:text-4xl lg:text-[2.9rem] leading-[1.08]">
                  {CLINIC_INFO.doctor.name}
                </h2>

                <div className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-brand-primary/30 bg-brand-light px-4 py-1.5 text-sm font-semibold text-brand-secondary">
                  <span className="h-2 w-2 rounded-full bg-brand-primary" aria-hidden="true" />
                  <span>{CLINIC_INFO.doctor.qualification}</span>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                style={{ originX: 0 }}
                className="mt-7 h-px w-full max-w-xl bg-brand-border"
              />

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.12 }}
                className="mt-7 space-y-4 text-base leading-relaxed text-brand-muted max-w-2xl"
              >
                <p>
                  At Pulse Family Clinic, {CLINIC_INFO.doctor.name} ({CLINIC_INFO.doctor.qualification})
                  provides attentive consultations grounded in clear communication, careful
                  evaluation, and patient comfort.
                </p>
                <p>
                  Whether you are visiting for a routine check-up, seasonal illness, adult
                  vaccination, or diagnostic guidance, every consultation is structured so you feel
                  heard and supported at every step.
                </p>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.22 }}
                className="mt-8 rounded-xl border border-brand-border bg-brand-light p-6 max-w-2xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-brand-secondary">Consultation Hours</p>
                      <p className="text-brand-muted">
                        {CLINIC_INFO.timings.days}, {CLINIC_INFO.timings.hours}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-brand-secondary">Clinic Location</p>
                      <p className="text-brand-muted">Panchavati Colony, Manikonda</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.28 }}
                className="mt-8"
              >
                <motion.button
                  type="button"
                  onClick={onBookClick}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-brand-secondary px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Book Consultation with Dr. Akhila</span>
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US WITH ANIMATED CONNECTING LINE */}
      <section ref={whyRef} className="border-t border-brand-border bg-brand-light py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                  Why Choose Us
                </p>
              </div>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-editorial text-brand-secondary sm:text-4xl lg:text-[2.75rem]">
                Thoughtful Care, Built Around Your Day.
              </h2>
            </motion.div>
          </div>

          <div className="relative mt-12">
            {/* Desktop Animated Connecting Trace */}
            <svg
              className="pointer-events-none hidden lg:block absolute top-14 inset-x-10 h-4 w-[calc(100%-5rem)] z-0"
              viewBox="0 0 1200 16"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="8"
                x2="1200"
                y2="8"
                stroke="#D9ECF2"
                strokeWidth="1.5"
              />
              <line
                ref={connectingLineRef}
                x1="0"
                y1="8"
                x2="1200"
                y2="8"
                stroke="#00B2C6"
                strokeOpacity="0.55"
                strokeWidth="2"
                strokeDasharray="1200"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_US.map((card, idx) => {
                const isHovered = hoveredWhy === card.id;
                return (
                  <motion.div
                    key={card.id}
                    onMouseEnter={() => setHoveredWhy(card.id)}
                    onMouseLeave={() => setHoveredWhy(null)}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    className="why-card-item group relative flex flex-col justify-between rounded-xl border border-brand-border bg-white p-7 transition-colors duration-300 hover:border-brand-primary/60"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-light border border-brand-border transition-colors group-hover:border-brand-primary/35">
                          <WhyIllustration id={card.id} hovered={isHovered} />
                        </div>
                        <span className="font-heading text-xs font-bold tracking-[0.16em] text-brand-muted/60 group-hover:text-brand-primary transition-colors">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-6 font-heading text-lg font-bold text-brand-secondary">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-6 h-0.5 w-8 rounded-full bg-brand-border transition-all duration-300 group-hover:w-16 group-hover:bg-brand-primary" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
