import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pulse Family Clinic | Neighbourhood Healthcare in Manikonda, Hyderabad",
  description:
    "Pulse Family Clinic in Manikonda, Hyderabad — led by Dr. Akhila Priyadarshini Botcha (M.B.B.S.). Offering doctor consultations, nursing services, diagnostics, home sample collection, and pharmacy under one roof.",
  keywords: [
    "Pulse Family Clinic",
    "Manikonda clinic",
    "Family clinic Hyderabad",
    "Dr. Akhila Priyadarshini Botcha",
    "Doctor consultation Manikonda",
    "Diagnostics Manikonda",
    "Home sample collection Hyderabad",
  ],
  openGraph: {
    title: "Pulse Family Clinic | Care That Moves With You",
    description:
      "Your trusted neighbourhood healthcare destination in Manikonda, Hyderabad for consultations, diagnostics, nursing and everyday medical needs.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="bg-brand-bg text-brand-text antialiased">
        {children}
      </body>
    </html>
  );
}
