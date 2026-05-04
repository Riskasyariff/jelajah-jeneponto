"use client";

import { useEffect, useState } from "react";
import { AnimatedMarqueeHero } from "@/components/ui/hero-3";

// Fallback Jeneponto-themed images jika API belum ada data
const FALLBACK_IMAGES = [
    "https://images.unsplash.com/photo-1432405972618-c6b0cfba8673?w=900&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=900&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=900&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1553152531-b98a2fc8d3bf?w=900&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=900&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=900&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1528164344705-47542687000d?w=900&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&auto=format&fit=crop&q=60",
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
