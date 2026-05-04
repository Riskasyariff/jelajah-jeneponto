"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { ZoomParallax } from "@/components/ui/zoom-parallax";

const API_BASE = "http://localhost:8081";

// Fallback jika API belum ada data
const FALLBACK_IMAGES = [
    {
        src: "https://images.unsplash.com/photo-1553152531-b98a2fc8d3bf?w=800&h=600&fit=crop",
        alt: "Pacuan Kuda Jeneponto — Tradisi pacuan kuda legendaris",
    },
    {
        src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&h=400&fit=crop",
        alt: "Tenun Lontara — Kain tenun tradisional bermotif aksara Lontara",
    },
    {
        src: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600&h=400&fit=crop",
        alt: "Sayur Gantala Jarang — Kuliner autentik rempah lokal",
    },
    {
        src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop",
        alt: "Upacara Adat — Ritual sakral masyarakat setempat",
    },
    {
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=800&fit=crop",
        alt: "Panorama Pesisir — Garis pantai eksotis di Laut Flores",
    },
    {
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop",
        alt: "Rumah Adat — Arsitektur tradisional Makassar",
    },
    {
        src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=400&fit=crop",
        alt: "Alam Jeneponto — Keindahan pegunungan dan hutan tropis",
    },
];

export default function CulturalGallery() {
    const headerRef = useRef(null);
    const isInView = useInView(headerRef, { once: true, margin: "-100px" });
    const [galleryImages, setGalleryImages] = useState(FALLBACK_IMAGES);

    useEffect(() => {
        const fetchCulturalImages = async () => {
            try {
                const res = await fetch(`${API_BASE}/api/cultural-images`);
                const data = await res.json();
                if (res.ok && data.data && data.data.length > 0) {
                    const images = data.data
                        .slice(0, 7)
                        .map((img: { url: string; caption: string }) => ({
                            src: img.url,
                            alt: img.caption || "Galeri Budaya Jeneponto",
                        }));
                    setGalleryImages(images);
                }
                // Jika kosong, tetap gunakan fallback
            } catch {
                // Jika API gagal, tetap gunakan fallback
            }
        };
        fetchCulturalImages();
    }, []);

    return (
        <section id="budaya" className="relative bg-background">
            {/* Section Header */}
            <div className="max-w-7xl mx-auto px-6 pt-24 md:pt-32 pb-12" ref={headerRef}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center"
                >
                    <span className="text-jeneponto-gold text-sm font-semibold tracking-widest uppercase">
                        Galeri Budaya
                    </span>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold mt-3 mb-4 text-foreground">
                        Kekayaan Budaya Turatea
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        Setiap sudut Jeneponto menyimpan cerita. Dari pacuan kuda yang
                        megah hingga tenunan yang penuh makna.
                    </p>
                </motion.div>
            </div>

            {/* Zoom Parallax Gallery */}
            <ZoomParallax images={galleryImages} />
        </section>
    );
}
