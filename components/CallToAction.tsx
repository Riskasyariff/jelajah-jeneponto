"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CallToAction() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="cta"
            className="relative py-32 md:py-40 overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-jeneponto-deep-blue via-jeneponto-deep-green to-jeneponto-deep-blue" />

            {/* Animated blurred orbs */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-jeneponto-emerald/10 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-jeneponto-gold/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-[0.03]">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-jeneponto-emerald text-sm font-medium backdrop-blur-sm"
                    >
                        <Sparkles className="size-4" />
                        Siap Menjelajah?
                    </motion.div>

                    <h2 className="font-heading text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        Mulai Petualangan Anda di{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-jeneponto-emerald to-jeneponto-gold">
                            Jeneponto
                        </span>
                    </h2>

                    <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
                        Rasakan keindahan alam, kekayaan budaya, dan keramahan masyarakat
                        Turatea. Jeneponto menanti cerita Anda.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button
                            render={<a href="#hero" />}
                            className="h-14 px-10 text-lg font-semibold rounded-full bg-jeneponto-emerald text-jeneponto-deep-green hover:bg-jeneponto-emerald/90 hover:shadow-[0_0_40px_rgba(45,212,168,0.5)] transition-all duration-300 gap-2"
                        >
                            Mulai Penjelajahan
                            <ArrowRight className="size-5" />
                        </Button>
                    
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
