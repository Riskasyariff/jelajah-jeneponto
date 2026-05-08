"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
    MapPin, ArrowLeft, Tag, Calendar, Star, Send, Camera,
    ImagePlus, User, MessageSquare, X
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import AeroHero from "@/components/ui/aero-hero-2";
import DestinationMap from "@/components/destination-map";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { toast } from "sonner";

const API_BASE = "http://localhost:8081";

interface DestinationDetail {
    id: number;
    name: string;
    slug: string;
    description: string;
    image_url: string;
    mobile_image_url: string;
    category: string;
    location: string;
    maps_link?: string;
    created_at: string;
}

interface GalleryImage {
    id: number;
    url: string;
}

// Mock testimonials (nanti dari API — hanya yang approved)
const MOCK_TESTIMONIALS = [
    {
        id: 1,
        name: "Ahmad Rifki",
        rating: 5,
        comment: "Tempat yang sangat indah dan masih asri! Udara sejuk dan pemandangan luar biasa. Sangat direkomendasikan untuk healing.",
        date: "28 Apr 2026",
        avatar: "AR",
    },
    {
        id: 2,
        name: "Siti Nurhaliza",
        rating: 4,
        comment: "Pemandangannya bagus sekali, tapi akses jalannya perlu diperbaiki. Selebihnya sangat memuaskan!",
        date: "25 Apr 2026",
        avatar: "SN",
    },
    {
        id: 3,
        name: "Budi Prasetyo",
        rating: 5,
        comment: "Luar biasa! Saya dan keluarga sangat menikmati liburan di sini. Pasti akan kembali lagi.",
        date: "20 Apr 2026",
        avatar: "BP",
    },
];

// Star rating component
function StarRating({
    rating,
    interactive = false,
    onRate,
}: {
    rating: number;
    interactive?: boolean;
    onRate?: (r: number) => void;
}) {
    return (
        <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    disabled={!interactive}
                    onClick={() => onRate?.(star)}
                    className={`${interactive ? "cursor-pointer hover:scale-110 transition-transform" : "cursor-default"}`}
                >
                    <Star
                        className={`w-5 h-5 ${
                            star <= rating
                                ? "fill-jeneponto-gold text-jeneponto-gold"
                                : "fill-none text-gray-300"
                        }`}
                    />
                </button>
            ))}
        </div>
    );
}

// Lightbox component
function Lightbox({
    src,
    alt,
    onClose,
}: {
    src: string;
    alt: string;
    onClose: () => void;
}) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <button
                className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
                onClick={onClose}
            >
                <X className="w-8 h-8" />
            </button>
            <img
                src={src}
                alt={alt}
                className="max-w-full max-h-[85vh] object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
            />
        </motion.div>
    );
}

export default function DestinasiDetailPage() {
    const params = useParams();
    const slug = params.slug as string;
    const [destination, setDestination] = useState<DestinationDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    // Lightbox
    const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

    // Testimonial form
    const [tName, setTName] = useState("");
    const [tRating, setTRating] = useState(5);
    const [tComment, setTComment] = useState("");
    const [tSubmitting, setTSubmitting] = useState(false);

    // Photo contribution
    const [cName, setCName] = useState("");
    const [cFile, setCFile] = useState<File | null>(null);
    const [cPreview, setCPreview] = useState<string | null>(null);
    const [cSubmitting, setCSubmitting] = useState(false);

    // Sync Data
    const [gallery, setGallery] = useState<GalleryImage[]>([]);
    const [testimonials, setTestimonials] = useState<typeof MOCK_TESTIMONIALS>(MOCK_TESTIMONIALS);

    useEffect(() => {
        if (!slug) return;
        
        const savedTestimonials = localStorage.getItem(`approved_testimonials_${slug}`);
        if (savedTestimonials) setTestimonials(JSON.parse(savedTestimonials));
    }, [slug]);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                // Fetch destination detail
                const res = await fetch(`${API_BASE}/api/destinations/${slug}`);
                const data = await res.json();
                if (res.ok && data.data) {
                    setDestination(data.data);
                } else {
                    setNotFound(true);
                }

                // Fetch gallery images
                const galleryRes = await fetch(`${API_BASE}/api/destinations/${slug}/images`);
                const galleryData = await galleryRes.json();
                if (galleryRes.ok && galleryData.data) {
                    setGallery(galleryData.data);
                }
            } catch {
                setNotFound(true);
            } finally {
                setIsLoading(false);
            }
        };
        fetchDetail();
    }, [slug]);

    const handleTestimonialSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!tName.trim() || !tComment.trim()) {
            toast.error("Nama dan komentar wajib diisi.");
            return;
        }
        setTSubmitting(true);
        
        // Simpan ke pending testimonials di localStorage
        const pendingKey = `testimonials_${slug}`;
        const currentPending = JSON.parse(localStorage.getItem(pendingKey) || "[]");
        currentPending.push({
            id: Date.now(),
            name: tName,
            rating: tRating,
            comment: tComment,
            date: new Date().toLocaleDateString("id-ID", { day: '2-digit', month: 'short', year: 'numeric' }),
            status: "pending"
        });
        localStorage.setItem(pendingKey, JSON.stringify(currentPending));

        await new Promise((r) => setTimeout(r, 1000));
        toast.success("Testimoni Anda berhasil dikirim! Akan ditinjau oleh admin sebelum ditampilkan.");
        setTName("");
        setTRating(5);
        setTComment("");
        setTSubmitting(false);
    };

    const handlePhotoContribute = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!cName.trim() || !cFile) {
            toast.error("Nama dan foto wajib diisi.");
            return;
        }
        setCSubmitting(true);
        
        // Simpan ke pending photos di localStorage
        const pendingKey = `photos_${slug}`;
        const currentPhotos = JSON.parse(localStorage.getItem(pendingKey) || "[]");
        currentPhotos.push({
            id: Date.now(),
            contributor: cName,
            url: cPreview, // URL object created by createObjectURL
            date: new Date().toLocaleDateString("id-ID", { day: '2-digit', month: 'short', year: 'numeric' })
        });
        localStorage.setItem(pendingKey, JSON.stringify(currentPhotos));

        await new Promise((r) => setTimeout(r, 1000));
        toast.success("Foto Anda berhasil dikirim! Akan ditinjau oleh admin sebelum ditampilkan di galeri.");
        setCName("");
        setCFile(null);
        setCPreview(null);
        setCSubmitting(false);
    };

    const handleContribFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            toast.error("Format file tidak didukung.");
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error("Ukuran file maksimal 5MB.");
            return;
        }
        setCFile(file);
        setCPreview(URL.createObjectURL(file));
    };

    if (isLoading) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen flex items-center justify-center bg-background">
                    <div className="w-8 h-8 border-2 border-jeneponto-emerald border-t-transparent rounded-full animate-spin" />
                </main>
            </>
        );
    }

    if (notFound || !destination) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen flex flex-col items-center justify-center bg-background text-center px-4">
                    <MapPin className="w-16 h-16 text-gray-300 mb-4" />
                    <h1 className="font-heading text-2xl font-bold text-foreground mb-2">
                        Destinasi Tidak Ditemukan
                    </h1>
                    <p className="text-muted-foreground mb-6">
                        Destinasi yang Anda cari belum tersedia atau telah dihapus.
                    </p>
                    <Link
                        href="/destinasi"
                        className="inline-flex items-center gap-2 text-jeneponto-emerald hover:underline"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Kembali ke Semua Destinasi
                    </Link>
                </main>
            </>
        );
    }

    const heroDesktop = destination.image_url || "https://images.unsplash.com/photo-1511884642898-4c92249e20b6";
    const heroMobile = destination.mobile_image_url || heroDesktop;

    return (
        <>
            <Navbar />

            {/* Lightbox */}
            {lightboxSrc && (
                <Lightbox
                    src={lightboxSrc}
                    alt={destination.name}
                    onClose={() => setLightboxSrc(null)}
                />
            )}

            <main className="min-h-screen bg-background">
                {/* ====== 1. HERO SECTION ====== */}
                <AeroHero 
                    name={destination.name}
                    category={destination.category}
                    location={destination.location}
                    backgroundImage={heroDesktop}
                    mobileBackgroundImage={heroMobile}
                    mapsLink={destination.maps_link}
                />

                <div className="relative bg-background">
                    {/* Back Navigation */}
                    <div className="container mx-auto max-w-7xl px-6 md:px-12 pt-12">
                        <Link
                            href="/destinasi"
                            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-jeneponto-emerald transition-colors mb-8"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Kembali ke Semua Destinasi
                        </Link>
                    </div>

                    {/* ====== 2. DESKRIPSI ====== */}
                    <section className="container mx-auto max-w-7xl px-6 md:px-12 pb-12">
                        <div className="w-20 h-1 rounded-full bg-jeneponto-emerald mb-8" />

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            viewport={{ once: true }}
                        >
                            {destination.description ? (
                                <div className="prose prose-lg max-w-none text-foreground/80 leading-relaxed">
                                    {destination.description.split("\n").map((paragraph, idx) => (
                                        <p key={idx} className="mb-4 last:mb-0">
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted-foreground italic">
                                    Belum ada deskripsi untuk destinasi ini.
                                </p>
                            )}
                        </motion.div>
                    </section>

                    {/* ====== 3. PETA LOKASI ====== */}
                    {destination.location && (
                        <section className="container mx-auto max-w-7xl px-6 md:px-12 pb-16">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6 flex items-center gap-2">
                                    <MapPin className="w-6 h-6 text-jeneponto-emerald" />
                                    Lokasi & Peta
                                </h2>
                                <DestinationMap name={destination.name} location={destination.location} />
                            </motion.div>
                        </section>
                    )}

                    {/* ====== 4. GALERI DOKUMENTASI ====== */}
                    <section className="container mx-auto max-w-7xl px-6 md:px-12 pb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6 flex items-center gap-2">
                                <Camera className="w-6 h-6 text-jeneponto-emerald" />
                                Galeri Dokumentasi
                            </h2>
                            {gallery.length === 0 ? (
                                <p className="text-muted-foreground italic">Belum ada foto galeri.</p>
                            ) : (
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {gallery.map((img) => (
                                        <motion.div
                                            key={img.id}
                                            className="group relative overflow-hidden rounded-xl cursor-pointer"
                                            whileHover={{ scale: 1.02 }}
                                            transition={{ duration: 0.2 }}
                                            onClick={() => setLightboxSrc(img.url)}
                                        >
                                            <img
                                                src={img.url}
                                                alt={`Dokumentasi ${destination.name}`}
                                                className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    </section>

                    {/* ====== 5. TESTIMONI PENGUNJUNG ====== */}
                    <section className="bg-gray-50 py-16">
                        <div className="container mx-auto max-w-7xl px-6 md:px-12">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-2 flex items-center gap-2">
                                    <MessageSquare className="w-6 h-6 text-jeneponto-emerald" />
                                    Testimoni Pengunjung
                                </h2>
                                <p className="text-muted-foreground mb-8">
                                    Pengalaman nyata dari wisatawan yang pernah mengunjungi {destination.name}.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {testimonials.length === 0 ? (
                                        <p className="text-muted-foreground italic col-span-3">Belum ada testimoni pengunjung.</p>
                                    ) : (
                                        testimonials.map((t) => (
                                            <Card key={t.id} className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
                                                <CardContent className="pt-6">
                                                    <div className="flex items-center gap-3 mb-4">
                                                        <div className="w-10 h-10 rounded-full bg-jeneponto-emerald/10 flex items-center justify-center text-jeneponto-emerald font-bold text-sm shrink-0">
                                                            {t.avatar || t.name.split(" ").map((n: string) => n[0]).join("").substring(0,2).toUpperCase()}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="font-semibold text-foreground text-sm truncate">{t.name}</p>
                                                            <p className="text-xs text-muted-foreground">{t.date}</p>
                                                        </div>
                                                    </div>
                                                    <StarRating rating={t.rating} />
                                                    <p className="text-sm text-foreground/80 mt-3 leading-relaxed">
                                                        &ldquo;{t.comment}&rdquo;
                                                    </p>
                                                </CardContent>
                                            </Card>
                                        ))
                                    )}
                                </div>
                            </motion.div>
                        </div>
                    </section>

                    {/* ====== 6. INTERAKSI PENGGUNA ====== */}
                    <section className="py-16">
                        <div className="container mx-auto max-w-7xl px-6 md:px-12">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                {/* Form Kirim Testimoni */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6 }}
                                    viewport={{ once: true }}
                                >
                                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-2 flex items-center gap-2">
                                        <Star className="w-6 h-6 text-jeneponto-gold" />
                                        Bagikan Pengalaman Anda
                                    </h2>
                                    <p className="text-muted-foreground mb-8">
                                        Pernah berkunjung ke {destination.name}? Ceritakan kesan Anda! Testimoni akan ditinjau admin sebelum ditampilkan.
                                    </p>

                                    <Card className="bg-white border shadow-sm w-full">
                                        <CardContent className="pt-6">
                                            <form onSubmit={handleTestimonialSubmit} className="space-y-4">
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium flex items-center gap-1">
                                                        <User className="w-3.5 h-3.5" /> Nama Anda
                                                    </label>
                                                    <Input
                                                        value={tName}
                                                        onChange={(e) => setTName(e.target.value)}
                                                        placeholder="Masukkan nama Anda"
                                                        required
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium">Rating</label>
                                                    <StarRating
                                                        rating={tRating}
                                                        interactive
                                                        onRate={setTRating}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium">Komentar</label>
                                                    <Textarea
                                                        value={tComment}
                                                        onChange={(e) => setTComment(e.target.value)}
                                                        placeholder="Ceritakan pengalaman Anda di sini..."
                                                        rows={4}
                                                        required
                                                    />
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Button
                                                        type="submit"
                                                        className="bg-jeneponto-emerald hover:bg-jeneponto-emerald/90 text-white"
                                                        disabled={tSubmitting}
                                                    >
                                                        {tSubmitting ? (
                                                            "Mengirim..."
                                                        ) : (
                                                            <>
                                                                <Send className="w-4 h-4 mr-2" />
                                                                Kirim Testimoni
                                                            </>
                                                        )}
                                                    </Button>
                                                    <span className="text-xs text-muted-foreground">
                                                        * Ditinjau sebelum ditampilkan
                                                    </span>
                                                </div>
                                            </form>
                                        </CardContent>
                                    </Card>
                                </motion.div>

                                {/* Form Kontribusi Foto */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-2 flex items-center gap-2">
                                        <ImagePlus className="w-6 h-6 text-jeneponto-emerald" />
                                        Kontribusi Dokumentasi
                                    </h2>
                                    <p className="text-muted-foreground mb-8">
                                        Punya foto keren dari {destination.name}? Bagikan untuk memperkaya galeri wisata ini!
                                    </p>

                                    <Card className="bg-white border shadow-sm w-full">
                                        <CardContent className="pt-6">
                                            <form onSubmit={handlePhotoContribute} className="space-y-4">
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium flex items-center gap-1">
                                                        <User className="w-3.5 h-3.5" /> Nama Kontributor
                                                    </label>
                                                    <Input
                                                        value={cName}
                                                        onChange={(e) => setCName(e.target.value)}
                                                        placeholder="Masukkan nama Anda"
                                                        required
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium">Foto Dokumentasi</label>
                                                    {cPreview ? (
                                                        <div className="relative group w-fit">
                                                            <img
                                                                src={cPreview}
                                                                alt="Preview"
                                                                className="h-40 rounded-xl object-cover border"
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setCFile(null);
                                                                    setCPreview(null);
                                                                }}
                                                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                                            >
                                                                <X className="w-3 h-3" />
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <label
                                                            htmlFor="contrib-photo"
                                                            className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
                                                        >
                                                            <Camera className="w-8 h-8 text-gray-300 mb-2" />
                                                            <span className="text-sm text-gray-400">Klik untuk pilih foto</span>
                                                            <span className="text-xs text-gray-300 mt-1">JPG, PNG, WebP • Maks 5MB</span>
                                                        </label>
                                                    )}
                                                    <input
                                                        id="contrib-photo"
                                                        type="file"
                                                        accept="image/jpeg,image/png,image/webp"
                                                        className="hidden"
                                                        onChange={handleContribFileSelect}
                                                    />
                                                </div>
                                                <div className="flex items-center gap-3 mt-auto">
                                                    <Button
                                                        type="submit"
                                                        className="bg-jeneponto-emerald hover:bg-jeneponto-emerald/90 text-white mt-1.5"
                                                        disabled={cSubmitting}
                                                    >
                                                        {cSubmitting ? (
                                                            "Mengirim..."
                                                        ) : (
                                                            <>
                                                                <Send className="w-4 h-4 mr-2" />
                                                                Kirim Foto
                                                            </>
                                                        )}
                                                    </Button>
                                                    <span className="text-xs text-muted-foreground mt-1.5">
                                                        * Ditinjau sebelum ditampilkan
                                                    </span>
                                                </div>
                                            </form>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            </div>
                        </div>
                    </section>

                    <div className="h-4" />
                </div>
            </main>
        </>
    );
}
