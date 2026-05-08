import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Jelajah Jeneponto — Keajaiban Alam & Budaya Sulawesi Selatan",
  description:
    "Temukan permata tersembunyi di Sulawesi Selatan. Dari gemuruh Air Terjun Tama'lulua hingga tradisi luhur masyarakat Turatea. Rasakan pengalaman storytelling digital yang tak terlupakan.",
  keywords: [
    "Jeneponto",
    "Sulawesi Selatan",
    "wisata",
    "budaya",
    "Air Terjun Tamalulua",
    "Turatea",
  ],
};

import { Toaster } from "@/components/ui/sonner";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <WhatsAppButton />
        <Toaster />
      </body>
    </html>
  );
}
