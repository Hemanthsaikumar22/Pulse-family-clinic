"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Phone,
  Navigation,
  MessageCircle,
  Clock,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import { CLINIC_INFO, NAV_LINKS, SERVICES } from "@/data/clinic";
import {
  AnimatedEcgLine,
  LocationBeaconGraphic,
  PrecisionClockGraphic,
  PulseLogo,
} from "./ClinicGraphics";
import { AppointmentForm } from "./AppointmentForm";

interface TimingsLocationFooterProps {
  onBookClick: () => void;
}

export function TimingsLocationFooter({ onBookClick }: TimingsLocationFooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".footer-headline-line", {
          y: "105%",
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleFooterNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <>
      {/* CLINIC TIMINGS */}
      <section className="bg-brand-light py-20 sm:py-24 border-t border-brand-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-brand-border bg-white p-8 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <PrecisionClockGraphic />
              </div>

              <div className="lg:col-span-7">
                <motion.div
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55 }}
                >
                  <div className="inline-flex items-center gap-3">
                    <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                      Clinic Timings
                    </p>
                  </div>
                  <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-editorial text-brand-secondary sm:text-4xl">
                    Consistent Care Through the Week.
                  </h2>
                </motion.div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className="rounded-xl border border-brand-border bg-brand-light p-6 transition-colors hover:border-brand-primary/50"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                      Working Days
                    </p>
                    <p className="mt-2 font-heading text-xl font-bold text-brand-secondary">
                      {CLINIC_INFO.timings.days}
                    </p>
                    <p className="mt-1 text-xs text-brand-muted">
                      Closed on Sundays
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className="rounded-xl border border-brand-border bg-brand-light p-6 transition-colors hover:border-brand-primary/50"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                      Clinic Hours
                    </p>
                    <p className="mt-2 font-heading text-xl font-bold text-brand-primary">
                      {CLINIC_INFO.timings.hours}
                    </p>
                    <p className="mt-1 text-xs text-brand-muted">
                      Walk-ins &amp; scheduled visits
                    </p>
                  </motion.div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <motion.button
                    type="button"
                    onClick={onBookClick}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-secondary px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary"
                  >
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>Schedule a Visit</span>
                  </motion.button>

                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-6 py-3.5 text-sm font-semibold text-brand-secondary transition-colors hover:border-brand-primary hover:text-brand-primary"
                  >
                    <Phone className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                    <span>Call {CLINIC_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION, CONTACT & APPOINTMENT BOOKING */}
      <section id="contact" className="bg-white py-20 sm:py-28 border-t border-brand-border">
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
                  Appointment &amp; Location
                </p>
              </div>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-editorial text-brand-secondary sm:text-4xl lg:text-[2.75rem] leading-[1.1]">
                Visit or Enquire in Manikonda.
              </h2>
            </motion.div>

            <p className="max-w-xs text-sm text-brand-muted">
              Plot No. 48, Ramalayam Road, Panchavati Colony · {CLINIC_INFO.timings.days},{" "}
              {CLINIC_INFO.timings.hours}.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Address, Animated Location Beacon, Actions & Map */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
                className="rounded-xl border border-brand-border bg-brand-light p-7 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <LocationBeaconGraphic />
                  <div>
                    <h3 className="font-heading text-xl font-bold text-brand-secondary">
                      {CLINIC_INFO.name}
                    </h3>
                    <address className="mt-2 not-italic text-sm leading-relaxed text-brand-muted">
                      {CLINIC_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-brand-border pt-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-brand-border text-brand-primary">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
                        Clinic Phone
                      </p>
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-heading text-lg font-bold text-brand-secondary hover:text-brand-primary transition-colors"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <span className="hidden sm:inline-block rounded-md border border-brand-border bg-white px-3 py-1 text-[11px] font-semibold text-brand-secondary">
                    {CLINIC_INFO.timings.days}
                  </span>
                </div>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <motion.a
                    whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                    href={CLINIC_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-secondary px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-brand-primary"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                  </motion.a>

                  <motion.a
                    whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-border bg-white px-4 py-3 text-xs font-semibold text-brand-secondary transition-colors hover:border-brand-primary hover:text-brand-primary"
                  >
                    <Phone className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                    <span>Call Clinic</span>
                  </motion.a>

                  <motion.a
                    whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                    href={CLINIC_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#128C7E]/30 bg-[#128C7E]/10 px-4 py-3 text-xs font-semibold text-[#0D6E63] transition-colors hover:bg-[#128C7E] hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </motion.a>
                </div>
              </motion.div>

              {/* Google Maps Integration */}
              <div className="overflow-hidden rounded-xl border border-brand-border bg-brand-light">
                <div className="flex items-center justify-between border-b border-brand-border bg-white px-5 py-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-secondary">
                    Panchavati Colony, Manikonda
                  </span>
                  <a
                    href={CLINIC_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
                  >
                    <span>Open in Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="relative h-64 sm:h-72 w-full">
                  <iframe
                    title="Pulse Family Clinic location on Google Maps"
                    src={CLINIC_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Validated Appointment Enquiry Form */}
            <div className="lg:col-span-6">
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="rounded-xl border border-brand-border bg-white p-7 sm:p-9"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
                  Appointment Enquiry
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-brand-secondary">
                  Book Your Visit via WhatsApp
                </h3>
                <p className="mt-2 mb-6 text-sm text-brand-muted">
                  Fill in your preferred service and date below to send an instant appointment
                  enquiry to our clinic desk.
                </p>

                <AppointmentForm />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        ref={footerRef}
        className="relative overflow-hidden bg-brand-secondary text-white pt-20 pb-24 md:pb-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-white/15 pb-14">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
                Pulse Family Clinic · Manikonda
              </p>
              <AnimatedEcgLine
                className="h-10 w-52 sm:w-64"
                strokeColor="#00B2C6"
                secondaryColor="rgba(255, 255, 255, 0.14)"
                duration={3.8}
              />
            </div>

            <h2 className="font-heading text-3xl font-extrabold uppercase tracking-editorial leading-[1.01] sm:text-5xl lg:text-6xl xl:text-[4.75rem]">
              <span className="block overflow-hidden pb-1">
                <span className="footer-headline-line block">A HEALTHIER TOMORROW</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="footer-headline-line block text-brand-primary">
                  STARTS TODAY.
                </span>
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-5">
              <PulseLogo light />
              <p className="max-w-xs text-sm leading-relaxed text-white/75">
                Your trusted neighbourhood healthcare destination for consultations, diagnostics,
                nursing and everyday medical needs in Manikonda, Hyderabad.
              </p>
              <div className="text-sm text-white/80">
                <p className="font-semibold text-white">{CLINIC_INFO.timings.days}</p>
                <p>{CLINIC_INFO.timings.hours}</p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleFooterNav(link.href);
                      }}
                      className="transition-colors hover:text-brand-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
                Services
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      onClick={(e) => {
                        e.preventDefault();
                        handleFooterNav("#services");
                      }}
                      className="transition-colors hover:text-brand-primary"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
                Contact &amp; Connect
              </h3>
              <address className="not-italic text-sm leading-relaxed text-white/80">
                {CLINIC_INFO.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <div>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-heading text-base font-bold text-white hover:text-brand-primary transition-colors"
                >
                  <Phone className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
              <div className="pt-1 flex flex-wrap gap-2.5">
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-brand-primary hover:text-brand-primary"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={CLINIC_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-brand-primary hover:text-brand-primary"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/65">
            <p>© {new Date().getFullYear()} Pulse Family Clinic. All rights reserved.</p>
            <p>Manikonda, Hyderabad – 500089</p>
          </div>
        </div>
      </footer>
    </>
  );
}
