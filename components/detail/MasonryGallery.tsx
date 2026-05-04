"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { WisataDetail } from "@/lib/data/wisata";
import { motion, AnimatePresence } from "framer-motion";

export function MasonryGallery({ wisata }: { wisata: WisataDetail }) {
    const [filter, setFilter] = useState<"all" | "official" | "user">("all");
    const [selectedImage, setSelectedImage] = useState<WisataDetail['gallery'][0] | null>(null);

    const filteredGallery = wisata.gallery.filter(
        img => filter === "all" || img.type === filter
    );

    return (
        <section className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-3xl font-heading font-bold text-foreground">Galeri Perjalanan</h2>

                {/* Filter Controls */}
                <div className="flex bg-muted p-1 rounded-lg w-fit">
                    {(["all", "official", "user"] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors 
                                ${filter === f
                                    ? "bg-background text-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                                }`}
                        >
                            {f === "all" ? "Semua" : f === "official" ? "Eksklusif" : "Kontribusi Traveler"}
                        </button>
                    ))}
                </div>
            </div>

            {/* Masonry Grid */}
            <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <AnimatePresence>
                    {filteredGallery.map((img) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            key={img.id}
                            className="relative aspect-square md:aspect-[4/5] rounded-xl overflow-hidden cursor-pointer group"
                            onClick={() => setSelectedImage(img)}
                        >
                            <Image
                                src={img.url}
                                alt={`Gallery image ${img.id}`}
                                fill
                                sizes="(max-width: 768px) 50vw, 33vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />

                            {/* Overlay info */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                                    <Badge variant="outline" className="bg-black/50 text-white border-none backdrop-blur-sm">
                                        {img.type === "official" ? "Official" : "Traveler"}
                                    </Badge>
                                    {img.author && (
                                        <span className="text-xs text-white/90 font-medium truncate ml-2">by {img.author}</span>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* Lightbox Dialog using Shadcn Dialog */}
            <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
                <DialogContent className="max-w-[90vw] md:max-w-5xl w-full p-1 bg-transparent border-none shadow-none flex flex-col justify-center items-center">
                    {/* Required accessibility title/description for shadcn dialog */}
                    <DialogTitle className="sr-only">Tampilan Penuh Gambar Rumbia</DialogTitle>
                    <DialogDescription className="sr-only">Tampilan layar penuh dari galeri destinasi wisata.</DialogDescription>

                    {selectedImage && (
                        <div className="relative w-full h-[80vh] rounded-lg overflow-hidden">
                            <Image
                                src={selectedImage.url}
                                alt="Expanded view"
                                fill
                                className="object-contain"
                                priority
                            />
                            {selectedImage.author && (
                                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-2 bg-black/60 backdrop-blur-md rounded-full text-white text-sm font-medium">
                                    Kontribusi Foto oleh: {selectedImage.author}
                                </div>
                            )}
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </section>
    );
}
