"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustAndAboutSection } from "@/components/TrustAndAboutSection";
import { ServicesAndFeatureSection } from "@/components/ServicesAndFeatureSection";
import { DoctorAndWhySection } from "@/components/DoctorAndWhySection";
import { PatientFeedbackSection } from "@/components/PatientFeedbackSection";
import { TimingsLocationFooter } from "@/components/TimingsLocationFooter";
import { AppointmentModal } from "@/components/AppointmentModal";
import { MobileStickyCta } from "@/components/MobileStickyCta";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("Doctor Consultation");

  const openBooking = (serviceTitle = "Doctor Consultation") => {
    setSelectedService(serviceTitle);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text">
      <Navbar onBookClick={() => openBooking("Doctor Consultation")} />

      <main className="flex-1">
        <HeroSection onBookClick={() => openBooking("Doctor Consultation")} />
        <TrustAndAboutSection />
        <ServicesAndFeatureSection onSelectService={(service) => openBooking(service)} />
        <DoctorAndWhySection onBookClick={() => openBooking("Doctor Consultation")} />
        <PatientFeedbackSection />
        <TimingsLocationFooter onBookClick={() => openBooking("Doctor Consultation")} />
      </main>

      <MobileStickyCta onBookClick={() => openBooking("Doctor Consultation")} />

      <AppointmentModal
        isOpen={modalOpen}
        selectedService={selectedService}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
