"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const API_BASE = "http://localhost:8081";

interface Destination {
    id: number;
    name: string;
    slug: string;
    description: string;
    image_url: string;
    category: string;
    location: string;
}

const FADE_UP = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, duration: 0.8 } },
};

const STAGGER = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function DestinasiPage() {
    const [destinations, setDestinations] = useState<Destination[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDestinations = async () => {
            try {
                const res = await fetch(`${API_BASE}/api/destinations`);
                const data = await res.json();
                if (res.ok && data.data) {
                    setDestinations(data.data);
                }
            } catch {
                console.log("[Destinasi] Gagal memuat data.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchDestinations();
    }, []);

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-background">
                {/* Hero Header */}
                <section className="relative pt-32 pb-16 px-4 text-center overflow-hidden">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-jeneponto-emerald/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-jeneponto-gold/5 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl pointer-events-none" />

                    <motion.div
                        initial="hidden"
                        animate="show"
                        variants={STAGGER}
                        className="relative z-10 max-w-3xl mx-auto"
                    >
                        <motion.span
                            variants={FADE_UP}
                            className="inline-block text-jeneponto-emerald text-sm font-semibold tracking-widest uppercase mb-3"
                        >
                            Destinasi Wisata
                        </motion.span>
                        <motion.h1
                            variants={FADE_UP}
                            className="font-heading text-4xl md:text-5xl font-bold tracking-tight text-foreground"
                        >
                            Jelajahi Seluruh Pesona Jeneponto
                        </motion.h1>
                        <motion.p
                            variants={FADE_UP}
                            className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
                        >
                            Temukan keindahan alam, kekayaan budaya, dan ragam kuliner yang menjadikan Jeneponto
                            sebagai permata tersembunyi di Sulawesi Selatan.
                        </motion.p>
                    </motion.div>
                </section>

                {/* Destinations Grid */}
                <section className="container mx-auto max-w-7xl px-4 pb-24">
                    {isLoading ? (
                        <div className="flex items-center justify-center h-48">
                            <div className="w-8 h-8 border-2 border-jeneponto-emerald border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : destinations.length === 0 ? (
                        <div className="text-center py-24 text-gray-400">
                            <MapPin className="w-12 h-12 mx-auto mb-3 opacity-50" />
                            <p>Belum ada destinasi yang terdaftar.</p>
                        </div>
                    ) : (
                        <motion.div
                            initial="hidden"
                            animate="show"
                            variants={STAGGER}
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {destinations.map((dest) => (
                                <motion.div key={dest.id} variants={FADE_UP}>
                                    <Link href={`/destinasi/${dest.slug}`}>
                                        <Card className="group h-full overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-0 gap-0">
                                            {/* Image */}
                                            <div className="overflow-hidden">
                                                {dest.image_url ? (
                                                    <img
                                                        src={dest.image_url}
                                                        alt={dest.name}
                                                        className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="aspect-[4/3] w-full bg-gray-100 flex items-center justify-center">
                                                        <MapPin className="w-10 h-10 text-gray-300" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Content */}
                                            <div className="p-5">
                                                <div className="flex items-start justify-between gap-2 mb-2">
                                                    <h3 className="font-heading text-lg font-bold text-foreground leading-tight">
                                                        {dest.name}
                                                    </h3>
                                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-jeneponto-emerald/10 transition-colors group-hover:bg-jeneponto-emerald/20 shrink-0">
                                                        <ArrowRight className="h-4 w-4 text-jeneponto-emerald transition-transform group-hover:translate-x-0.5" />
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2 mb-3">
                                                    <Badge
                                                        variant="outline"
                                                        className={
                                                            dest.category === "Alam"
                                                                ? "bg-green-50 text-green-700 border-green-200 text-xs"
                                                                : dest.category === "Budaya"
                                                                ? "bg-purple-50 text-purple-700 border-purple-200 text-xs"
                                                                : dest.category === "Sejarah"
                                                                ? "bg-amber-50 text-amber-700 border-amber-200 text-xs"
                                                                : "bg-orange-50 text-orange-700 border-orange-200 text-xs"
                                                        }
                                                    >
                                                        {dest.category}
                                                    </Badge>
                                                    {dest.location && (
                                                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                            <MapPin className="w-3 h-3" />
                                                            {dest.location}
                                                        </span>
                                                    )}
                                                </div>

                                                </div>
                                        </Card>
                                    </Link>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </section>
            </main>
            <Footer />
        </>
    );
}
