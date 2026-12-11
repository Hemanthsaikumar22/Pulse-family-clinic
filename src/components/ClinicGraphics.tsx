"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export function PulseLogo({ light = false }: { light?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl border ${
          light
            ? "border-white/20 bg-white/10"
            : "border-brand-primary/20 bg-brand-light"
        }`}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="2"
            width="24"
            height="24"
            rx="7"
            stroke={light ? "#FFFFFF" : "#214184"}
            strokeWidth="1.75"
          />
          <path
            d="M5.5 14.5H9.5L11.8 9.5L14.5 19.5L17 12.2L19 14.5H22.5"
            stroke="#00B2C6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-[17px] font-bold tracking-tight ${
            light ? "text-white" : "text-brand-secondary"
          }`}
        >
          Pulse
        </span>
        <span
          className={`mt-0.5 text-[11px] font-medium uppercase tracking-[0.18em] ${
            light ? "text-brand-light/80" : "text-brand-muted"
          }`}
        >
          Family Clinic
        </span>
      </div>
    </div>
  );
}

export function AnimatedEcgLine({
  className = "",
  strokeColor = "#00B2C6",
  secondaryColor = "rgba(33, 65, 132, 0.14)",
  showBaselineTicks = false,
  duration = 3.4,
}: {
  className?: string;
  strokeColor?: string;
  secondaryColor?: string;
  showBaselineTicks?: boolean;
  duration?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const pathData =
    "M0 44 H96 L112 44 L124 22 L138 68 L152 10 L166 76 L178 44 L216 44 L230 34 L242 44 H352 L366 22 L380 68 L394 10 L408 76 L420 44 H560";

  return (
    <svg
      viewBox="0 0 560 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {showBaselineTicks && (
        <g opacity="0.22">
          <line x1="0" y1="44" x2="560" y2="44" stroke={secondaryColor} strokeWidth="1" strokeDasharray="3 6" />
          {[70, 140, 210, 280, 350, 420, 490].map((x) => (
            <line key={x} x1={x} y1="38" x2={x} y2="50" stroke={secondaryColor} strokeWidth="1" />
          ))}
        </g>
      )}
      <path
        d={pathData}
        stroke={secondaryColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {prefersReducedMotion ? (
        <path
          d={pathData}
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <>
          <motion.path
            d={pathData}
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="190 480"
            initial={{ strokeDashoffset: 670, opacity: 0.7 }}
            animate={{
              strokeDashoffset: [670, 0, -670],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.path
            d={pathData}
            stroke={strokeColor}
            strokeWidth="5"
            strokeOpacity="0.16"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="90 580"
            initial={{ strokeDashoffset: 670 }}
            animate={{
              strokeDashoffset: [670, 0, -670],
            }}
            transition={{
              duration,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </>
      )}
    </svg>
  );
}

/**
 * Architectural translucent 3D-inspired medical cross with layered bevel planes.
 */
function TranslucentCross3D({
  size = 64,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Back depth plane */}
      <g transform="translate(5, 6)" opacity="0.22">
        <rect x="31" y="12" width="18" height="56" rx="6" fill="#214184" />
        <rect x="12" y="31" width="56" height="18" rx="6" fill="#214184" />
      </g>
      {/* Frosted outer containment frame */}
      <rect
        x="4"
        y="4"
        width="72"
        height="72"
        rx="22"
        fill="#FFFFFF"
        fillOpacity="0.72"
        stroke="#DDF0F4"
        strokeWidth="1.25"
      />
      {/* Vertical bar */}
      <rect
        x="33"
        y="16"
        width="14"
        height="48"
        rx="5"
        fill="#00B2C6"
        fillOpacity="0.78"
      />
      {/* Horizontal bar */}
      <rect
        x="16"
        y="33"
        width="48"
        height="14"
        rx="5"
        fill="#214184"
        fillOpacity="0.82"
      />
      {/* Translucent top highlight facet */}
      <rect
        x="33"
        y="33"
        width="14"
        height="14"
        rx="3"
        fill="#00B2C6"
        fillOpacity="0.95"
      />
      <path
        d="M35 19H45"
        stroke="#FFFFFF"
        strokeOpacity="0.6"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeroMedicalGraphics() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle dual concentric orbital rings top-right */}
      <motion.div
        className="absolute -top-20 -right-16 h-80 w-80 sm:h-[28rem] sm:w-[28rem]"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 56, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 440 440" fill="none" className="h-full w-full">
          <circle
            cx="220"
            cy="220"
            r="196"
            stroke="#00B2C6"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle
            cx="220"
            cy="220"
            r="146"
            stroke="#214184"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          <circle cx="220" cy="24" r="4.5" fill="#00B2C6" fillOpacity="0.55" />
          <circle cx="366" cy="220" r="3.5" fill="#214184" fillOpacity="0.4" />
        </svg>
      </motion.div>

      {/* Secondary counter-rotating micro arc bottom-right */}
      <motion.div
        className="hidden lg:block absolute -bottom-24 right-10 h-64 w-64"
        animate={prefersReducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 260 260" fill="none" className="h-full w-full">
          <circle
            cx="130"
            cy="130"
            r="112"
            stroke="#00B2C6"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="3 9"
          />
          <circle cx="130" cy="18" r="3" fill="#00B2C6" fillOpacity="0.45" />
        </svg>
      </motion.div>

      {/* Soft ambient light halo */}
      <motion.div
        className="absolute bottom-8 -left-20 h-72 w-72 rounded-full bg-brand-primary/[0.05] blur-3xl"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.09, 1], opacity: [0.5, 0.85, 0.5] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Primary Floating Translucent 3D Medical Cross */}
      <motion.div
        className="hidden lg:block absolute top-24 right-[46%] z-20"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [-8, 10, -8], rotate: [-2, 3, -2] }
        }
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <TranslucentCross3D size={64} />
      </motion.div>

      {/* Secondary Smaller Translucent 3D Cross */}
      <motion.div
        className="hidden xl:block absolute top-14 right-12 z-20"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [6, -8, 6], rotate: [2, -3, 2] }
        }
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        <TranslucentCross3D size={46} className="opacity-80" />
      </motion.div>

      {/* Small floating ECG pulse badge node */}
      <motion.div
        className="hidden md:flex absolute bottom-24 right-[45%] z-20 h-11 w-11 items-center justify-center rounded-2xl border border-brand-border bg-white/85 backdrop-blur-md"
        animate={prefersReducedMotion ? undefined : { y: [7, -7, 7] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 12H7L9.5 6L13 18L15.5 10L17.5 12H21"
            stroke="#00B2C6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}

export function AboutCircularGraphic({ className = "" }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <motion.svg
        viewBox="0 0 220 220"
        fill="none"
        className="h-full w-full"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="110"
          cy="110"
          r="98"
          stroke="#00B2C6"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <circle
          cx="110"
          cy="110"
          r="76"
          stroke="#214184"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <circle cx="110" cy="12" r="4" fill="#00B2C6" />
        <circle cx="186" cy="110" r="3" fill="#214184" fillOpacity="0.55" />
      </motion.svg>
    </div>
  );
}

export function ServiceIcon({
  id,
  className = "w-7 h-7",
  isHovered = false,
}: {
  id: string;
  className?: string;
  isHovered?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const active = isHovered && !prefersReducedMotion;

  switch (id) {
    case "doctor-consultation":
      return (
        <motion.svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
          animate={active ? { scale: 1.06 } : { scale: 1 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <path
            d="M10 6V13C10 16.3137 12.6863 19 16 19C19.3137 19 22 16.3137 22 13V6"
            stroke="#214184"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M8 6H12M20 6H24" stroke="#00B2C6" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M16 19V22.5C16 24.9853 18.0147 27 20.5 27C22.9853 27 25 24.9853 25 22.5V18"
            stroke="#214184"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <motion.circle
            cx="25"
            cy="15.5"
            r="2.5"
            stroke="#00B2C6"
            strokeWidth="1.8"
            animate={active ? { scale: [1, 1.3, 1] } : { scale: 1 }}
            transition={{ duration: 0.6 }}
          />
        </motion.svg>
      );
    case "adult-vaccinations":
      return (
        <motion.svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
          animate={active ? { scale: 1.06 } : { scale: 1 }}
          transition={{ duration: 0.28 }}
        >
          <path
            d="M16 4L26 8.5V15.5C26 21.8 21.7 26.9 16 28.5C10.3 26.9 6 21.8 6 15.5V8.5L16 4Z"
            stroke="#214184"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <motion.path
            d="M16 11V20M11.5 15.5H20.5"
            stroke="#00B2C6"
            strokeWidth="2"
            strokeLinecap="round"
            animate={active ? { rotate: 90 } : { rotate: 0 }}
            style={{ originX: "16px", originY: "15.5px" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />
        </motion.svg>
      );
    case "injections":
      return (
        <motion.svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <motion.g
            animate={active ? { x: -1.5, y: 1.5 } : { x: 0, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <path
              d="M21.5 6.5L25.5 10.5M23.5 8.5L19.5 12.5"
              stroke="#00B2C6"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </motion.g>
          <path
            d="M17.5 10.5L21.5 14.5L12.5 23.5L8.5 19.5L17.5 10.5Z"
            stroke="#214184"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 21.5L6 26M14 14L16.5 16.5"
            stroke="#00B2C6"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </motion.svg>
      );
    case "wound-dressing":
      return (
        <motion.svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
          animate={active ? { rotate: 6 } : { rotate: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <rect
            x="6.5"
            y="12"
            width="19"
            height="8"
            rx="4"
            transform="rotate(-45 6.5 12)"
            stroke="#214184"
            strokeWidth="1.8"
          />
          <motion.rect
            x="13"
            y="13"
            width="6"
            height="6"
            rx="1.5"
            stroke="#00B2C6"
            strokeWidth="1.75"
            animate={active ? { scale: 1.15 } : { scale: 1 }}
            style={{ originX: "16px", originY: "16px" }}
            transition={{ duration: 0.25 }}
          />
          <circle cx="20.5" cy="11.5" r="1" fill="#00B2C6" />
          <circle cx="11.5" cy="20.5" r="1" fill="#00B2C6" />
        </motion.svg>
      );
    case "nebulisation":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <motion.path
            d="M6 12H18C20.2091 12 22 10.2091 22 8C22 5.79086 20.2091 4 18 4C16.1 4 14.5 5.3 14.1 7.1"
            stroke="#00B2C6"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={active ? { x: 2 } : { x: 0 }}
            transition={{ duration: 0.3 }}
          />
          <path
            d="M5 17H22.5C24.9853 17 27 19.0147 27 21.5C27 23.9853 24.9853 26 22.5 26C20.5 26 18.8 24.7 18.2 22.8"
            stroke="#214184"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <motion.path
            d="M7 22H14"
            stroke="#00B2C6"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={active ? { x: 3 } : { x: 0 }}
            transition={{ duration: 0.35 }}
          />
        </svg>
      );
    case "diagnostics":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6H20M13.5 6V13.2L8.3 22.6C7.6 23.9 8.5 25.5 10 25.5H22C23.5 25.5 24.4 23.9 23.7 22.6L18.5 13.2V6"
            stroke="#214184"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            d="M10.5 19.5H21.5"
            stroke="#00B2C6"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={active ? { y: -1.5 } : { y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.circle
            cx="15"
            cy="22.5"
            r="1.1"
            fill="#00B2C6"
            animate={active ? { y: -2 } : { y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <circle cx="18.5" cy="21.5" r="1" fill="#214184" />
        </svg>
      );
    case "home-sample-collection":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.5 14.5L16 6L26.5 14.5"
            stroke="#214184"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 12.5V25.5H23.5V12.5"
            stroke="#214184"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            d="M16 14V21M12.5 17.5H19.5"
            stroke="#00B2C6"
            strokeWidth="1.9"
            strokeLinecap="round"
            animate={active ? { scale: 1.18 } : { scale: 1 }}
            style={{ originX: "16px", originY: "17.5px" }}
            transition={{ duration: 0.25 }}
          />
        </svg>
      );
    case "pharmacy":
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect
            x="7"
            y="10"
            width="18"
            height="16"
            rx="3.5"
            stroke="#214184"
            strokeWidth="1.8"
          />
          <motion.path
            d="M10 6H22V10H10V6Z"
            stroke="#00B2C6"
            strokeWidth="1.8"
            strokeLinejoin="round"
            animate={active ? { y: -1 } : { y: 0 }}
            transition={{ duration: 0.25 }}
          />
          <motion.path
            d="M16 14.5V21.5M12.5 18H19.5"
            stroke="#00B2C6"
            strokeWidth="1.9"
            strokeLinecap="round"
            animate={active ? { scale: 1.15 } : { scale: 1 }}
            style={{ originX: "16px", originY: "18px" }}
            transition={{ duration: 0.25 }}
          />
        </svg>
      );
  }
}

export function PrecisionClockGraphic() {
  const prefersReducedMotion = useReducedMotion();
  const ticks = Array.from({ length: 12 }, (_, idx) => idx * 30);

  return (
    <div className="relative mx-auto flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center">
      {/* Subtle pulsing teal halo behind clock */}
      {!prefersReducedMotion && (
        <motion.div
          className="pointer-events-none absolute inset-3 rounded-full border border-brand-primary/30"
          animate={{ scale: [1, 1.07, 1], opacity: [0.45, 0.08, 0.45] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        />
      )}

      <svg
        viewBox="0 0 280 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full"
        aria-label="Clinic operating hours clock from 10:00 AM to 9:00 PM"
      >
        <circle
          cx="140"
          cy="140"
          r="128"
          fill="#FFFFFF"
          stroke="#DDF0F4"
          strokeWidth="2"
        />
        <circle
          cx="140"
          cy="140"
          r="112"
          stroke="#214184"
          strokeOpacity="0.08"
          strokeWidth="1"
        />

        {/* Pulsing active clinic arc (10:00 AM to 9:00 PM) */}
        <motion.circle
          cx="140"
          cy="140"
          r="98"
          stroke="#00B2C6"
          strokeWidth="10"
          strokeDasharray="564 616"
          transform="rotate(-150 140 140)"
          strokeLinecap="round"
          animate={
            prefersReducedMotion
              ? { strokeOpacity: 0.25 }
              : { strokeOpacity: [0.16, 0.34, 0.16] }
          }
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Hour markers */}
        {ticks.map((angle, i) => {
          const isQuarter = i % 3 === 0;
          return (
            <line
              key={angle}
              x1="140"
              y1={isQuarter ? "24" : "28"}
              x2="140"
              y2={isQuarter ? "38" : "35"}
              stroke={isQuarter ? "#214184" : "#8DA2B5"}
              strokeWidth={isQuarter ? "2.5" : "1.5"}
              strokeLinecap="round"
              transform={`rotate(${angle} 140 140)`}
            />
          );
        })}

        {/* 10 AM and 9 PM active anchor dots */}
        <circle cx="55" cy="91" r="5" fill="#00B2C6" />
        <circle cx="42" cy="140" r="5" fill="#214184" />

        {/* Smooth animated hour hand */}
        <motion.g
          style={{ originX: "140px", originY: "140px" }}
          animate={prefersReducedMotion ? undefined : { rotate: [0, 360] }}
          transition={{ duration: 72, repeat: Infinity, ease: "linear" }}
        >
          <line
            x1="140"
            y1="140"
            x2="96"
            y2="114"
            stroke="#214184"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Smooth animated minute hand */}
        <motion.g
          style={{ originX: "140px", originY: "140px" }}
          animate={prefersReducedMotion ? undefined : { rotate: [0, 360] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        >
          <line
            x1="140"
            y1="140"
            x2="140"
            y2="68"
            stroke="#214184"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Smooth sweeping teal second hand */}
        <motion.g
          style={{ originX: "140px", originY: "140px" }}
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <line
            x1="140"
            y1="156"
            x2="140"
            y2="54"
            stroke="#00B2C6"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </motion.g>

        <circle cx="140" cy="140" r="7" fill="#214184" />
        <circle cx="140" cy="140" r="3" fill="#00B2C6" />
      </svg>

      {/* Subtle status badge with live-pulse teal indicator */}
      <div className="absolute -bottom-2 right-2 z-20 inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-secondary shadow-sm">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          {!prefersReducedMotion && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-primary opacity-75" />
          )}
          <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-primary" />
        </span>
        <span>Open Mon – Sat</span>
      </div>
    </div>
  );
}

export function LocationBeaconGraphic() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
      {!prefersReducedMotion && (
        <motion.span
          className="absolute inset-0 rounded-2xl border border-brand-primary/50"
          animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
          aria-hidden="true"
        />
      )}
      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-border bg-white text-brand-primary">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 21C15.5 17.4 19 14.1764 19 10.2C19 6.22355 15.866 3 12 3C8.13401 3 5 6.22355 5 10.2C5 14.1764 8.5 17.4 12 21Z"
            stroke="#214184"
            strokeWidth="1.8"
          />
          <circle cx="12" cy="10" r="2.75" stroke="#00B2C6" strokeWidth="1.8" />
        </svg>
      </div>
    </div>
  );
}
