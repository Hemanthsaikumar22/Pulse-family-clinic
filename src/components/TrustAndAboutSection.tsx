"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Stethoscope, HeartHandshake, FlaskConical, Pill, ArrowRight } from "lucide-react";
import { TRUST_HIGHLIGHTS } from "@/data/clinic";
import { AboutCircularGraphic } from "./ClinicGraphics";

const TRUST_ICONS: Record<string, React.ReactNode> = {
  consultations: <Stethoscope className="h-5 w-5 text-brand-primary" aria-hidden="true" />,
  nursing: <HeartHandshake className="h-5 w-5 text-brand-primary" aria-hidden="true" />,
  diagnostics: <FlaskConical className="h-5 w-5 text-brand-primary" aria-hidden="true" />,
  pharmacy: <Pill className="h-5 w-5 text-brand-primary" aria-hidden="true" />,
};

export function TrustAndAboutSection() {
  const aboutRef = useRef<HTMLElement>(null);
  const aboutImgWrapRef = useRef<HTMLDivElement>(null);
  const aboutImgInnerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (aboutImgWrapRef.current && aboutRef.current) {
          gsap.fromTo(
            aboutImgWrapRef.current,
            { clipPath: "inset(10% 0% 10% 0% round 1.25rem)", opacity: 0.85 },
            {
              clipPath: "inset(0% 0% 0% 0% round 1.25rem)",
              opacity: 1,
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: aboutRef.current,
                start: "top 74%",
                once: true,
              },
            }
          );
        }
        if (aboutImgInnerRef.current && aboutRef.current) {
          gsap.fromTo(
            aboutImgInnerRef.current,
            { scale: 1.08 },
            {
              scale: 1,
              duration: 1.15,
              ease: "power3.out",
              scrollTrigger: {
                trigger: aboutRef.current,
                start: "top 74%",
                once: true,
              },
            }
          );
        }
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  const scrollToServices = () => {
    const el = document.querySelector("#services");
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <>
      {/* TRUST HIGHLIGHTS */}
      <section
        aria-label="Core Healthcare Pillars"
        className="border-y border-brand-border bg-brand-light py-8 sm:py-10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {TRUST_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.48, delay: prefersReducedMotion ? 0 : idx * 0.08 }}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                className="group flex items-start gap-4 rounded-xl border border-brand-border bg-white px-5 py-4 transition-colors hover:border-brand-primary/50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-light transition-colors group-hover:bg-brand-primary/10">
                  {TRUST_ICONS[item.id]}
                </div>
                <div>
                  <h2 className="font-heading text-sm font-bold text-brand-secondary">
                    {item.label}
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" ref={aboutRef} className="relative overflow-hidden bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Image Column */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative">
                <AboutCircularGraphic className="hidden sm:block absolute -top-12 -left-12 z-0 h-44 w-44" />

                <div
                  ref={aboutImgWrapRef}
                  className="group relative z-10 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-brand-border bg-brand-light"
                >
                  <div ref={aboutImgInnerRef} className="relative h-full w-full">
                    <Image
                      src="/images/about-clinic.jpg"
                      alt="Clean and sunlit consultation room inside Pulse Family Clinic in Manikonda"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Subtle Floating Decorative Element */}
                <motion.div
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: 0.25 }}
                  className="hidden sm:flex absolute -bottom-5 -right-4 z-20 items-center gap-3 rounded-xl border border-brand-border bg-white/95 px-4 py-3 backdrop-blur-md"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M12 5V19M5 12H19"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <div className="leading-tight">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-brand-primary">
                      Panchavati Colony
                    </p>
                    <p className="text-xs font-semibold text-brand-secondary">
                      Neighbourhood Care
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right Typography & Learn More CTA */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
              >
                <div className="inline-flex items-center gap-3">
                  <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                    About Pulse Family Clinic
                  </p>
                </div>
                <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-editorial text-brand-secondary sm:text-4xl lg:text-[2.75rem] leading-[1.1]">
                  Your Health Deserves Personal Attention.
                </h2>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.12 }}
                className="mt-6 space-y-4 text-base leading-relaxed text-brand-muted"
              >
                <p>
                  Pulse Family Clinic is designed as a calm, dependable neighbourhood healthcare
                  destination in Panchavati Colony, Manikonda. Rather than navigating crowded
                  hospitals for everyday medical concerns, families receive attentive primary care
                  in an environment built around clarity and comfort.
                </p>
                <p>
                  From unhurried doctor consultations and safe nursing procedures to diagnostics,
                  home sample collection, and an in-house pharmacy, every detail works together so
                  your care feels straightforward, personal, and close to home.
                </p>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.18 }}
                className="mt-7"
              >
                <button
                  type="button"
                  onClick={scrollToServices}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-brand-border bg-brand-light px-6 py-3 text-sm font-semibold text-brand-secondary transition-colors hover:border-brand-primary hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                >
                  <span>Learn More About Our Services</span>
                  <ArrowRight
                    className="h-4 w-4 text-brand-primary transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                style={{ originX: 0 }}
                className="mt-8 h-px w-full bg-brand-border"
              />

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.22 }}
                className="mt-7 grid grid-cols-2 gap-6"
              >
                <div>
                  <p className="font-heading text-2xl font-extrabold text-brand-secondary">
                    8 Services
                  </p>
                  <p className="mt-1 text-xs text-brand-muted">
                    Coordinated everyday healthcare under one roof
                  </p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-brand-primary">
                    10 AM – 9 PM
                  </p>
                  <p className="mt-1 text-xs text-brand-muted">
                    Accessible Monday through Saturday in Manikonda
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
