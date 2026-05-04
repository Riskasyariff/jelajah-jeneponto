"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { WisataDetail } from "@/lib/data/wisata";
import Image from "next/image";

interface DetailHeroProps {
    wisata: WisataDetail;
}

export function DetailHero({ wisata }: DetailHeroProps) {
    const { scrollY } = useScroll();
    // Move the background slower than the scroll content for parallax
    const yTransform = useTransform(scrollY, [0, 1000], [0, 300]);
    const opacityTransform = useTransform(scrollY, [0, 600], [1, 0]);

    const isNature = wisata.category.toLowerCase() === "alam";

    return (
        <section className="relative h-screen w-full overflow-hidden bg-jeneponto-deep-green">
            {/* Parallax Background */}
            <motion.div
                style={{ y: yTransform }}
                className="absolute inset-0 h-full w-full"
            >
                <Image
                    src={wisata.heroImage}
                    alt={`Hero image of ${wisata.name}`}
                    fill
                    priority
                    className="object-cover"
                />
            </motion.div>

            {/* Gradient Overlay for Text Readability - Smooth bottom to top */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

            {/* Content Container */}
            <motion.div
                style={{ opacity: opacityTransform }}
                className="absolute inset-0 flex flex-col justify-end pb-24 md:pb-32 px-6 container max-w-7xl mx-auto"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-4xl"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <Badge
                            variant="secondary"
                            className={`px-3 py-1 text-sm rounded-full tracking-wide bg-background/20 backdrop-blur-md text-white border-white/20`}
                        >
                            {wisata.category}
                        </Badge>
                        <div className="flex items-center text-white/80 text-sm">
                            <MapPin className="w-4 h-4 mr-1" />
                            {wisata.location.address}
                        </div>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6 leading-tight drop-shadow-lg">
                        {wisata.name}
                    </h1>

                    <p className="text-xl md:text-2xl text-white/90 max-w-2xl font-light">
                        {wisata.tagline}
                    </p>
                </motion.div>
            </motion.div>

            {/* Scroll Down Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-white/60 text-xs tracking-[0.2em] uppercase">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="h-10 w-[1px] bg-gradient-to-b from-white to-transparent dark"
                />
            </motion.div>
        </section>
    );
}
