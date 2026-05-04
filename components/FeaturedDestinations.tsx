"use client";

import { useEffect, useState } from "react";
import { EthicalHero } from "@/components/ui/hero-5";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export interface Destination {
    id: number;
    name: string;
    slug: string;
    description: string;
    image: string;
    image_url?: string;
    category: "Alam" | "Budaya" | string;
    location: string;
}

// Fallback data jika API belum tersedia
const FALLBACK_DESTINATIONS: Destination[] = [
    {
        id: 1,
        name: "Air Terjun Tama'lulua",
        slug: "air-terjun-tamalulua",
        description:
            "Pesona air terjun tersembunyi di antara tebing hijau yang menjulang tinggi. Suara gemuruh air menciptakan harmoni alam yang memukau.",
        image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&h=400&fit=crop",
        category: "Alam",
        location: "Kec. Rumbia",
    },
    {
        id: 2,
        name: "Lembah Hijau Rumbia",
        slug: "lembah-hijau-rumbia",
        description:
            "Hamparan hijau yang membentang luas dengan udara sejuk pegunungan. Destinasi sempurna untuk melepas penat dari hiruk-pikuk kota.",
        image:
            "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=400&fit=crop",
        category: "Alam",
        location: "Kec. Rumbia",
    },
    {
        id: 3,
        name: "Pantai Apparalang",
        slug: "pantai-apparalang",
        description:
            "Tebing karang eksotis yang menghadap Laut Flores. Spot foto ikonik dengan pemandangan matahari terbenam yang memesona.",
        image:
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop",
        category: "Alam",
        location: "Kec. Tarowang",
    },
];

const API_BASE = "http://localhost:8081";

export default function FeaturedDestinations() {
    const [destinations, setDestinations] = useState<Destination[]>(FALLBACK_DESTINATIONS);

    useEffect(() => {
        const fetchDestinations = async () => {
            try {
                const res = await fetch(`${API_BASE}/api/destinations`);
                const data = await res.json();
                if (res.ok && data.data && data.data.length > 0) {
                    // Map API response to Destination format
                    const mapped = data.data.slice(0, 3).map((d: {
                        id: number;
                        name: string;
                        slug: string;
                        description: string;
                        image_url: string;
                        category: string;
                        location: string;
                    }) => ({
                        id: d.id,
                        name: d.name,
                        slug: d.slug,
                        description: d.description,
                        image: d.image_url,
                        category: d.category,
                        location: d.location,
                    }));
                    setDestinations(mapped);
                }
                // Jika kosong, tetap gunakan fallback
            } catch {
                // Jika API gagal, tetap gunakan fallback
            }
        };
        fetchDestinations();
    }, []);

    return (
        <div id="destinasi" className="relative bg-background overflow-hidden scroll-m-20">
            {/* Decorative bg */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-jeneponto-emerald/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-jeneponto-gold/5 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl pointer-events-none" />

            <EthicalHero
                title={
                    <>
                        <span className="block text-jeneponto-emerald text-sm font-semibold tracking-widest uppercase mb-3">
                            Destinasi Unggulan
                        </span>
                        Pesona Tersembunyi Jeneponto
                    </>
                }
                subtitle="Jelajahi keindahan alam dan kekayaan budaya yang menjadikan Jeneponto permata Sulawesi Selatan"
                features={destinations.slice(0, 3).map(dest => ({
                    id: dest.id,
                    title: dest.name,
                    imageUrl: dest.image,
                    href: `/destinasi/${dest.slug}`
                }))}
            />

            {/* Lihat Semua Destinasi Button */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex justify-center -mt-6 pb-16"
            >
                <Link href="/destinasi">
                    <Button
                        size="lg"
                        className="bg-jeneponto-emerald hover:bg-jeneponto-emerald/90 text-white rounded-full px-8 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                        Lihat Semua Destinasi
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                </Link>
            </motion.div>
        </div>
    );
}
