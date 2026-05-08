"use client";

import { useEffect, useState } from "react";
import { AnimatedMarqueeHero } from "@/components/ui/hero-3";

// Fallback Jeneponto-themed images jika API belum ada data
const FALLBACK_IMAGES = [
    "/img/herosection/hero_1777821938015988000.jpeg",
    "/img/herosection/hero_1777821955798639000.jpeg",
    "/img/herosection/hero_1777821960881482000.jpeg",
    "/img/herosection/hero_1777822002732377000.jpeg",
    "/img/herosection/hero_1777822015998716000.jpeg",
    "/img/herosection/hero_1777822031465822000.jpeg",
    "/img/herosection/hero_1777822042798634000.jpeg",
    "/img/herosection/hero_1777822056502019000.jpeg",
    "/img/herosection/hero_1777822070864990000.jpeg",
];

const API_BASE = "http://localhost:8081";

export default function AnimatedMarqueeHeroSection() {
    const [heroImages, setHeroImages] = useState<string[]>(FALLBACK_IMAGES);

    useEffect(() => {
        const fetchHeroImages = async () => {
            try {
                const res = await fetch(`${API_BASE}/api/hero-images`);
                const data = await res.json();

                if (res.ok && data.data && data.data.length > 0) {
                    const urls = data.data
                        .slice(0, 10) // Maksimal 10 foto
                        .map((img: { url: string }) => img.url);
                    setHeroImages(urls);
                }
                // Jika kosong, tetap gunakan fallback images
            } catch {
                // Jika API gagal, tetap gunakan fallback images
                console.log("[Hero] Menggunakan gambar fallback.");
            }
        };

        fetchHeroImages();
    }, []);

    return (
        <AnimatedMarqueeHero 
            tagline="Temukan Permata Tersembunyi di Sulawesi Selatan"
            title={
                <>
                    Jelajah Keajaiban
                    <br />
                    <span className="text-jeneponto-emerald">Alam</span> &{" "}
                    <span className="text-jeneponto-gold">Budaya</span> Jeneponto
                </>
            }
            description="Dari gemuruh Air Terjun Tama'lulua hingga tradisi luhur masyarakat Turatea. Rasakan pengalaman storytelling digital yang tak terlupakan."
            ctaText="Eksplorasi Sekarang"
            images={heroImages}
        />
    );
}
