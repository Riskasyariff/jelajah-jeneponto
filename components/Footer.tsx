"use client";

import { Compass, Heart, Lock } from "lucide-react";
import Link from "next/link";

const footerLinks = [
    {
        title: "Destinasi",
        links: [
            { label: "Air Terjun Tama'lulua", href: "/destinasi/air-terjun-tamalulua" },
            { label: "Lembah Hijau Rumbia", href: "/destinasi/lembah-hijau-rumbia" },
            { label: "Pantai Apparalang", href: "/destinasi/pantai-apparalang" },
        ],
    },
    {
        title: "Jelajahi",
        links: [
            { label: "Sejarah Turatea", href: "/#sejarah" },
            { label: "Galeri Budaya", href: "/#budaya" },
            { label: "Peta Wisata", href: "/#destinasi" },
        ],
    },
    {
        title: "Informasi",
        links: [
            { label: "Tentang Kami", href: "/#hero" },
            { label: "Fasilitas Publik", href: "/#destinasi" },
            { label: "FAQ", href: "#" },
        ],
    },
];

export default function Footer() {
    return (
        <footer className="bg-jeneponto-deep-green border-t border-white/5 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4 group w-fit">
                            <Compass className="size-6 text-jeneponto-emerald transition-transform group-hover:rotate-12" />
                            <span className="font-heading text-xl font-bold text-white">
                                Jelajah{" "}
                                <span className="text-jeneponto-emerald">Jeneponto</span>
                            </span>
                        </Link>
                        <p className="text-white/60 text-sm leading-relaxed mb-6">
                            Platform storytelling digital untuk menghubungkan wisatawan dengan
                            keindahan alam dan kekayaan narasi luhur masyarakat Turatea, Sulawesi Selatan.
                        </p>
                    </div>

                    {/* Link columns */}
                    {footerLinks.map((group) => (
                        <div key={group.title}>
                            <h4 className="font-heading text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                                {group.title}
                            </h4>
                            <ul className="space-y-3">
                                {group.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/50 hover:text-jeneponto-emerald hover:pl-2 transition-all duration-300 flex items-center"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="mt-16 pt-8 border-t border-white/10 flex flex-col-reverse md:flex-row items-center justify-between gap-6">
                    <p className="text-white/40 text-sm text-center md:text-left">
                        &copy; {new Date().getFullYear()} Jelajah Jeneponto. Dimoderasi Bersama Masyarakat Lokal.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <p className="text-white/40 text-sm flex items-center gap-1.5">
                            Dibuat dengan{" "}
                            <Heart className="size-4 animate-pulse fill-jeneponto-emerald text-transparent" />{" "}
                            untuk Butta Turatea
                        </p>

                        <div className="h-4 w-px bg-white/10 hidden sm:block"></div>

                        <Link
                            href="/admin/login"
                            className="bg-jeneponto-emerald/10 hover:bg-jeneponto-emerald text-jeneponto-emerald hover:text-white border border-jeneponto-emerald/30 px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all shadow-sm flex items-center gap-2 group"
                        >
                            <Lock className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                            Portal Admin
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
