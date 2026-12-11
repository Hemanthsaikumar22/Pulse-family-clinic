"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MessageCircle, Phone, Copy, Check } from "lucide-react";
import { CLINIC_INFO, SERVICES } from "@/data/clinic";

interface AppointmentFormProps {
  defaultService?: string;
  compact?: boolean;
  onSuccessDone?: () => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  preferredDay?: string;
}

const TIME_SLOTS = [
  { label: "Morning", range: "10 AM – 1 PM", value: "Morning (10:00 AM – 1:00 PM)" },
  { label: "Afternoon", range: "1 PM – 5 PM", value: "Afternoon (1:00 PM – 5:00 PM)" },
  { label: "Evening", range: "5 PM – 9 PM", value: "Evening (5:00 PM – 9:00 PM)" },
];

export function AppointmentForm({
  defaultService = "Doctor Consultation",
  compact = false,
  onSuccessDone,
}: AppointmentFormProps) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [preferredDay, setPreferredDay] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0].value);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [readyToSend, setReadyToSend] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter the patient’s full name.";
    }
    const cleanPhone = phone.replace(/[\s\-+]/g, "").replace(/^91/, "");
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = "Please enter a valid 10-digit mobile number.";
    }
    if (!service) {
      nextErrors.service = "Please select a service.";
    }
    if (!preferredDay) {
      nextErrors.preferredDay = "Please choose a preferred date (Mon – Sat).";
    } else {
      const selectedDate = new Date(`${preferredDay}T00:00:00`);
      if (selectedDate.getDay() === 0) {
        nextErrors.preferredDay = "Clinic is open Monday to Saturday. Please choose another day.";
      }
    }
    return nextErrors;
  };

  const formattedMessage = [
    "Hello Pulse Family Clinic,",
    "I would like to enquire about an appointment:",
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Service: ${service}`,
    `Preferred Date: ${preferredDay}`,
    `Time Window: ${timeSlot}`,
    notes.trim() ? `Message: ${notes.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/917702707444?text=${encodeURIComponent(formattedMessage)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setReadyToSend(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const resetForm = () => {
    setName("");
    setPhone("");
    setPreferredDay("");
    setNotes("");
    setErrors({});
    setReadyToSend(false);
    setCopied(false);
  };

  const todayIso = new Date().toISOString().split("T")[0];

  if (readyToSend) {
    return (
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
        className="rounded-xl border border-brand-primary/35 bg-brand-light p-6 sm:p-7"
        role="status"
        aria-live="polite"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
          Enquiry Ready to Send
        </p>
        <h3 className="mt-1.5 font-heading text-xl font-bold text-brand-secondary">
          Send Your Appointment Enquiry via WhatsApp
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-brand-muted">
          Because appointments are confirmed directly by our clinic desk (not auto-booked online),
          please tap <strong className="text-brand-text">Send on WhatsApp</strong> or call{" "}
          <strong className="text-brand-text">{CLINIC_INFO.phoneDisplay}</strong> to confirm your
          slot for <span className="font-semibold text-brand-text">{service}</span> on{" "}
          <span className="font-semibold text-brand-text">{preferredDay}</span> ({timeSlot}).
        </p>

        <div className="mt-5 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#128C7E] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send on WhatsApp</span>
          </a>

          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-secondary transition-colors hover:border-brand-primary"
          >
            <Phone className="h-4 w-4 text-brand-primary" aria-hidden="true" />
            <span>Call {CLINIC_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-border bg-white px-4 py-3 text-xs font-semibold text-brand-muted transition-colors hover:border-brand-primary hover:text-brand-secondary"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-brand-primary" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied" : "Copy Details"}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            resetForm();
            if (onSuccessDone) onSuccessDone();
          }}
          className="mt-5 text-xs font-semibold text-brand-secondary underline underline-offset-4 hover:text-brand-primary"
        >
          {onSuccessDone ? "Close & Reset" : "Edit enquiry details"}
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? "space-y-4" : "space-y-5"}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={compact ? "modal-patient-name" : "patient-name"}
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-secondary mb-1.5"
          >
            Patient Name *
          </label>
          <input
            id={compact ? "modal-patient-name" : "patient-name"}
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="e.g. Karthik Reddy"
            className={`w-full rounded-lg border bg-brand-light/40 px-4 py-2.5 text-sm text-brand-text placeholder:text-brand-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/25 transition-all ${
              errors.name ? "border-red-500" : "border-brand-border focus:border-brand-primary"
            }`}
          />
          <AnimatePresence>
            {errors.name && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-1 text-xs text-red-600"
              >
                {errors.name}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div>
          <label
            htmlFor={compact ? "modal-patient-phone" : "patient-phone"}
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-secondary mb-1.5"
          >
            Phone Number *
          </label>
          <input
            id={compact ? "modal-patient-phone" : "patient-phone"}
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="e.g. 98490 12345"
            className={`w-full rounded-lg border bg-brand-light/40 px-4 py-2.5 text-sm text-brand-text placeholder:text-brand-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/25 transition-all ${
              errors.phone ? "border-red-500" : "border-brand-border focus:border-brand-primary"
            }`}
          />
          <AnimatePresence>
            {errors.phone && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-1 text-xs text-red-600"
              >
                {errors.phone}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={compact ? "modal-service" : "clinic-service"}
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-secondary mb-1.5"
          >
            Service Needed *
          </label>
          <select
            id={compact ? "modal-service" : "clinic-service"}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-lg border border-brand-border bg-brand-light/40 px-4 py-2.5 text-sm text-brand-text focus:bg-white focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/25 transition-all"
          >
            {SERVICES.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={compact ? "modal-date" : "preferred-date"}
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-secondary mb-1.5"
          >
            Preferred Date (Mon – Sat) *
          </label>
          <input
            id={compact ? "modal-date" : "preferred-date"}
            type="date"
            min={todayIso}
            value={preferredDay}
            onChange={(e) => {
              setPreferredDay(e.target.value);
              if (errors.preferredDay) setErrors((prev) => ({ ...prev, preferredDay: undefined }));
            }}
            className={`w-full rounded-lg border bg-brand-light/40 px-4 py-2.5 text-sm text-brand-text focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/25 transition-all ${
              errors.preferredDay ? "border-red-500" : "border-brand-border focus:border-brand-primary"
            }`}
          />
          <AnimatePresence>
            {errors.preferredDay && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-1 text-xs text-red-600"
              >
                {errors.preferredDay}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div>
        <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-secondary mb-2">
          Preferred Time Window
        </span>
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Preferred Time Window">
          {TIME_SLOTS.map((slot) => {
            const active = timeSlot === slot.value;
            return (
              <button
                key={slot.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setTimeSlot(slot.value)}
                className={`rounded-lg border px-3 py-2 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                  active
                    ? "border-brand-primary bg-brand-light text-brand-secondary"
                    : "border-brand-border bg-white text-brand-muted hover:border-brand-primary/40"
                }`}
              >
                <span className="block text-xs font-semibold">{slot.label}</span>
                <span className="block text-[11px] opacity-80">{slot.range}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor={compact ? "modal-notes" : "visit-notes"}
          className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-secondary mb-1.5"
        >
          Message (Optional)
        </label>
        <textarea
          id={compact ? "modal-notes" : "visit-notes"}
          rows={compact ? 2 : 3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Briefly share symptoms, test requests, or home collection address in Manikonda..."
          className="w-full rounded-lg border border-brand-border bg-brand-light/40 px-4 py-2.5 text-sm text-brand-text placeholder:text-brand-muted/60 focus:bg-white focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/25 resize-none transition-all"
        />
      </div>

      <motion.button
        type="submit"
        whileHover={prefersReducedMotion ? undefined : { y: -1 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-secondary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>Prepare WhatsApp Appointment Enquiry</span>
      </motion.button>
      <p className="text-center text-[11px] text-brand-muted">
        Generates a pre-filled WhatsApp enquiry for our clinic desk ({CLINIC_INFO.phoneDisplay}).
      </p>
    </form>
  );
}
