"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, CalendarCheck, Phone } from "lucide-react";
import { PulseLogo } from "./ClinicGraphics";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic";

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-brand-border py-3"
          : "bg-white/75 backdrop-blur-sm border-b border-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          aria-label="Pulse Family Clinic home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-xl"
        >
          <PulseLogo />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="text-sm font-medium text-brand-text/80 transition-colors hover:text-brand-primary focus:outline-none focus-visible:text-brand-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="h-5 w-px bg-brand-border" aria-hidden="true" />

          <motion.button
            type="button"
            onClick={onBookClick}
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-full bg-brand-secondary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </motion.button>
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={CLINIC_INFO.phoneHref}
            aria-label="Call Pulse Family Clinic"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-brand-light text-brand-secondary transition-colors hover:border-brand-primary hover:text-brand-primary"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-white text-brand-text transition-colors hover:border-brand-primary"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-brand-border bg-white lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-4">
              <ul className="space-y-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-brand-text transition-colors hover:bg-brand-light hover:text-brand-secondary"
                    >
                      <span>{item.label}</span>
                      <span className="text-xs text-brand-primary">→</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="pt-2 border-t border-brand-border flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookClick();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-secondary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-primary"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </button>
                <p className="text-center text-xs text-brand-muted">
                  {CLINIC_INFO.timings.days} · {CLINIC_INFO.timings.hours}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
