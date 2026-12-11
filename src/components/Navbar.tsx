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
  const [activeSection, setActiveSection] = useState("#home");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
    setActiveSection(href);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-brand-border py-3"
          : "bg-transparent border-b border-transparent py-4 sm:py-5"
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
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-lg"
        >
          <PulseLogo />
        </a>

        {/* Desktop Navigation with Active Indicator */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <li key={item.href} className="relative py-1">
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`text-sm font-medium transition-colors focus:outline-none focus-visible:text-brand-primary ${
                      isActive
                        ? "text-brand-secondary font-semibold"
                        : "text-brand-text/75 hover:text-brand-primary"
                    }`}
                  >
                    {item.label}
                  </a>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-brand-primary"
                    />
                  )}
                </li>
              );
            })}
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-white/90 text-brand-secondary transition-colors hover:border-brand-primary hover:text-brand-primary"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-white/90 text-brand-text transition-colors hover:border-brand-primary"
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
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="overflow-hidden border-t border-brand-border bg-white lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 space-y-4">
              <ul className="space-y-1">
                {NAV_LINKS.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.href);
                        }}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? "bg-brand-light text-brand-secondary font-semibold"
                            : "text-brand-text hover:bg-brand-light/70"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-xs text-brand-primary">
                          {isActive ? "●" : "→"}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-3 border-t border-brand-border flex flex-col gap-3">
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
