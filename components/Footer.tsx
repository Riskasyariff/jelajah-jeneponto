"use client";
import { ModemAnimatedFooter } from "@/components/ui/modem-animated-footer";
import { Compass, Lock } from "lucide-react";

export default function Footer() {
  const navLinks = [
    { label: "Destinasi", href: "/#destinasi" },
    { label: "Sejarah Turatea", href: "/#sejarah" },
    { label: "Galeri Budaya", href: "/#budaya" },
    { label: "Admin Portal", href: "/admin/login" },
  ];

  return (
    <ModemAnimatedFooter
      brandName="Jelajah Jeneponto"
      brandDescription="Platform storytelling digital untuk menghubungkan wisatawan dengan keindahan alam dan kekayaan narasi luhur masyarakat Turatea, Sulawesi Selatan."
      navLinks={navLinks}
      creatorName="Masyarakat Lokal"
      creatorUrl="#"
      brandIcon={<Compass className="w-8 sm:w-10 md:w-14 h-8 sm:h-10 md:h-14 text-background drop-shadow-lg" />}
      className="bg-jeneponto-deep-green"
    />
  );
}
