export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export const CLINIC_INFO = {
  name: "Pulse Family Clinic",
  phoneDisplay: "7702 707 444",
  phoneHref: "tel:+917702707444",
  whatsappHref:
    "https://wa.me/917702707444?text=Hello%20Pulse%20Family%20Clinic%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.",
  addressLines: [
    "Plot No. 48, Ramalayam Road,",
    "Road No. 10, Panchavati Colony,",
    "Manikonda, Hyderabad – 500089.",
  ],
  fullAddress:
    "Plot No. 48, Ramalayam Road, Road No. 10, Panchavati Colony, Manikonda, Hyderabad – 500089",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Plot+No.+48+Ramalayam+Road+Road+No.+10+Panchavati+Colony+Manikonda+Hyderabad+500089",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Pulse+Family+Clinic+Plot+No.+48+Ramalayam+Road+Manikonda+Hyderabad+500089",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Panchavati%20Colony%20Manikonda%20Hyderabad%20500089&t=&z=15&ie=UTF8&iwloc=&output=embed",
  timings: {
    days: "Monday to Saturday",
    hours: "10:00 AM – 9:00 PM",
  },
  doctor: {
    name: "Dr. Akhila Priyadarshini Botcha",
    qualification: "M.B.B.S.",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Doctor", href: "#doctor" },
  { label: "Contact", href: "#contact" },
];

export const TRUST_HIGHLIGHTS = [
  {
    id: "consultations",
    label: "Doctor Consultations",
    detail: "Thoughtful, unhurried clinical evaluation",
  },
  {
    id: "nursing",
    label: "Nursing Services",
    detail: "Gentle procedures, injections & dressings",
  },
  {
    id: "diagnostics",
    label: "Diagnostics",
    detail: "Reliable lab investigations & screening",
  },
  {
    id: "pharmacy",
    label: "Pharmacy",
    detail: "Authentic medicines dispensed on-site",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "doctor-consultation",
    title: "Doctor Consultation",
    description:
      "One-on-one medical consultations for everyday ailments, preventive health reviews, and ongoing family care.",
    tag: "Primary Care",
  },
  {
    id: "adult-vaccinations",
    title: "Adult Vaccinations",
    description:
      "Routine and preventive adult immunisations administered safely with proper clinical guidance.",
    tag: "Preventive",
  },
  {
    id: "injections",
    title: "Injections (IV/IM)",
    description:
      "Prescribed intravenous and intramuscular injections delivered with strict hygiene and patient comfort.",
    tag: "Nursing",
  },
  {
    id: "wound-dressing",
    title: "Wound Dressing",
    description:
      "Sterile cleaning, dressing, and follow-up wound care for cuts, minor injuries, and post-procedure recovery.",
    tag: "Clinical Care",
  },
  {
    id: "nebulisation",
    title: "Nebulisation",
    description:
      "Calm, monitored respiratory nebulisation support for breathing discomfort and airway relief.",
    tag: "Respiratory",
  },
  {
    id: "diagnostics",
    title: "Diagnostics",
    description:
      "Convenient blood and routine diagnostic testing coordinated seamlessly with your doctor visit.",
    tag: "Lab Services",
  },
  {
    id: "home-sample-collection",
    title: "Home Sample Collection",
    description:
      "Trained collection support at your doorstep in and around Manikonda for stress-free testing.",
    tag: "Home Care",
  },
  {
    id: "pharmacy",
    title: "Pharmacy",
    description:
      "Dispensing prescribed medications right at the clinic so your treatment starts without extra errands.",
    tag: "In-House",
  },
];

export const WHY_CHOOSE_US = [
  {
    id: "patient-centred",
    title: "Patient-Centred Care",
    description:
      "Every visit starts with attentive listening, clear explanations, and respect for your time and comfort.",
  },
  {
    id: "convenient-healthcare",
    title: "Convenient Healthcare",
    description:
      "Located right in Panchavati Colony with extended evening hours until 9:00 PM for working families.",
  },
  {
    id: "comprehensive-services",
    title: "Comprehensive Services",
    description:
      "Consultations, nursing procedures, diagnostics, home sample collection, and pharmacy thoughtfully unified.",
  },
  {
    id: "dedicated-support",
    title: "Dedicated Medical Support",
    description:
      "Consistent clinical follow-through and responsive support via phone or WhatsApp whenever questions arise.",
  },
];
