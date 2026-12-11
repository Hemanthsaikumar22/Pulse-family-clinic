import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CLINIC_INFO } from "@/data/clinic";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://pulse-family-clinic-mahanth-dhwfwcxql-hemanthsaikumar22.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Pulse Family Clinic | Trusted Family Healthcare in Manikonda, Hyderabad",
  description:
    "Pulse Family Clinic in Panchavati Colony, Manikonda, Hyderabad — led by Dr. Akhila Priyadarshini Botcha (M.B.B.S.). Doctor consultations, adult vaccinations, IV/IM injections, wound dressing, nebulisation, diagnostics, home sample collection, and pharmacy.",
  keywords: [
    "Pulse Family Clinic",
    "Manikonda clinic",
    "Family clinic Manikonda Hyderabad",
    "Dr. Akhila Priyadarshini Botcha",
    "Doctor consultation Manikonda",
    "Diagnostics Manikonda",
    "Home sample collection Manikonda",
    "Panchavati Colony clinic",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Pulse Family Clinic | Care That Moves With You",
    description:
      "Your trusted neighbourhood healthcare destination in Manikonda, Hyderabad for consultations, diagnostics, nursing and everyday medical needs.",
    url: SITE_URL,
    siteName: "Pulse Family Clinic",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-consultation.jpg",
        width: 1408,
        height: 768,
        alt: "Doctor consulting a patient at Pulse Family Clinic, Manikonda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pulse Family Clinic | Manikonda, Hyderabad",
    description:
      "Consultations, nursing care, diagnostics, home sample collection and pharmacy under one roof in Panchavati Colony, Manikonda.",
    images: ["/images/hero-consultation.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: CLINIC_INFO.name,
  url: SITE_URL,
  telephone: "+91-7702707444",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 48, Ramalayam Road, Road No. 10, Panchavati Colony",
    addressLocality: "Manikonda, Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500089",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "21:00",
    },
  ],
  physician: {
    "@type": "Physician",
    name: CLINIC_INFO.doctor.name,
    medicalSpecialty: "GeneralPractice",
  },
  availableService: [
    { "@type": "MedicalProcedure", name: "Doctor Consultation" },
    { "@type": "MedicalProcedure", name: "Adult Vaccinations" },
    { "@type": "MedicalProcedure", name: "Injections (IV/IM)" },
    { "@type": "MedicalProcedure", name: "Wound Dressing" },
    { "@type": "MedicalProcedure", name: "Nebulisation" },
    { "@type": "MedicalTest", name: "Diagnostics" },
    { "@type": "MedicalTest", name: "Home Sample Collection" },
    { "@type": "MedicalBusiness", name: "Pharmacy" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="bg-brand-bg text-brand-text antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
