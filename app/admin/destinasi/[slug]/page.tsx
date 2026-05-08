"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import {
    Save, ArrowLeft, ImagePlus, Trash2, Loader2, MapPin, Tag, FileText,
    Star, Check, X, Camera, MessageSquare, User
} from "lucide-react";
import AdminSidebar from "@/components/ui/sidebar-with-submenu";
import Link from "next/link";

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
    maps_link: string;
    created_at: string;
}

interface GalleryImage {
    id: number;
    url: string;
}

// Mock: Testimoni pending
const MOCK_PENDING_TESTIMONIALS = [
    {
        id: 101,
        name: "Aisyah Putri",
        rating: 5,
        comment: "Tempatnya luar biasa indah, sangat recommended untuk liburan keluarga!",
        date: "03 Mei 2026",
        status: "pending",
    },
    {
        id: 102,
        name: "Dandi Irawan",
        rating: 4,
        comment: "Pemandangan bagus, tapi sampah agak banyak. Tolong dijaga kebersihannya.",
        date: "02 Mei 2026",
        status: "pending",
    },
    {
        id: 103,
        name: "Rizki Ananda",
        rating: 2,
        comment: "Tempatnya biasa saja menurut saya, kurang terawat.",
        date: "01 Mei 2026",
        status: "pending",
    },
];

// Mock: Kontribusi foto pending
const MOCK_PENDING_PHOTOS = [
    {
        id: 201,
        contributor: "Alya Zahra",
        url: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=300&h=200&fit=crop",
        date: "03 Mei 2026",
    },
    {
        id: 202,
        contributor: "Fadli Rahman",
        url: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=300&h=200&fit=crop",
        date: "02 Mei 2026",
    },
];

// Mock: Testimoni yang sudah di-approve
const MOCK_APPROVED_TESTIMONIALS = [
    {
        id: 1,
        name: "Ahmad Rifki",
        rating: 5,
        comment: "Tempat yang sangat indah dan masih asri! Udara sejuk dan pemandangan luar biasa. Sangat direkomendasikan untuk healing.",
        date: "28 Apr 2026",
        avatar: "AR",
        status: "approved"
    },
    {
        id: 2,
        name: "Siti Nurhaliza",
        rating: 4,
        comment: "Pemandangannya bagus sekali, tapi akses jalannya perlu diperbaiki. Selebihnya sangat memuaskan!",
        date: "25 Apr 2026",
        avatar: "SN",
        status: "approved"
    },
    {
        id: 3,
        name: "Budi Prasetyo",
        rating: 5,
        comment: "Luar biasa! Saya dan keluarga sangat menikmati liburan di sini. Pasti akan kembali lagi.",
        date: "20 Apr 2026",
        avatar: "BP",
        status: "approved"
    },
];

// Star display
function Stars({ rating }: { rating: number }) {
    return (
        <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
                <Star
                    key={s}
                    className={`w-3.5 h-3.5 ${
                        s <= rating ? "fill-jeneponto-gold text-jeneponto-gold" : "fill-none text-gray-300"
                    }`}
                />
            ))}
        </div>
    );
}

export default function AdminDestinasiDetail() {
    const router = useRouter();
    const params = useParams();
    const slug = params.slug as string;

    const [adminName, setAdminName] = useState("Admin");
    const [destination, setDestination] = useState<DestinationDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    // Form state
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Alam");
    const [location, setLocation] = useState("");
    const [mapsLink, setMapsLink] = useState("");
    const [newFile, setNewFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [newMobileFile, setNewMobileFile] = useState<File | null>(null);
    const [mobilePreviewUrl, setMobilePreviewUrl] = useState<string | null>(null);

    // Mock state for review panels
    const [pendingTestimonials, setPendingTestimonials] = useState<typeof MOCK_PENDING_TESTIMONIALS>([]);
    const [pendingPhotos, setPendingPhotos] = useState<typeof MOCK_PENDING_PHOTOS>([]);
    const [adminGallery, setAdminGallery] = useState<GalleryImage[]>([]);
    const [approvedTestimonials, setApprovedTestimonials] = useState<typeof MOCK_APPROVED_TESTIMONIALS>([]);
    const [isMockLoaded, setIsMockLoaded] = useState(false);

    const fetchGallery = useCallback(async () => {
        try {
            const res = await fetch(`${API_BASE}/api/destinations/${slug}/images`);
            const data = await res.json();
            if (res.ok && data.data) {
                setAdminGallery(data.data);
            }
        } catch {
            console.error("Gagal memuat galeri.");
        }
    }, [slug]);

    useEffect(() => {
        if (!slug) return;
        const savedTestimonials = localStorage.getItem(`testimonials_${slug}`);
        const savedApproved = localStorage.getItem(`approved_testimonials_${slug}`);
        const savedPhotos = localStorage.getItem(`photos_${slug}`);

        if (savedTestimonials) setPendingTestimonials(JSON.parse(savedTestimonials));
        else setPendingTestimonials(MOCK_PENDING_TESTIMONIALS);

        if (savedApproved) setApprovedTestimonials(JSON.parse(savedApproved));
        else setApprovedTestimonials(MOCK_APPROVED_TESTIMONIALS);

        if (savedPhotos) setPendingPhotos(JSON.parse(savedPhotos));
        else setPendingPhotos(MOCK_PENDING_PHOTOS);
        
        fetchGallery();
        setIsMockLoaded(true);
    }, [slug, fetchGallery]);

    useEffect(() => {
        if (isMockLoaded && slug) {
            localStorage.setItem(`testimonials_${slug}`, JSON.stringify(pendingTestimonials));
            localStorage.setItem(`approved_testimonials_${slug}`, JSON.stringify(approvedTestimonials));
            localStorage.setItem(`photos_${slug}`, JSON.stringify(pendingPhotos));
        }
    }, [pendingTestimonials, approvedTestimonials, pendingPhotos, isMockLoaded, slug]);

    useEffect(() => {
        const token = localStorage.getItem("admin_token");
        if (!token) {
            router.push("/admin/login");
        } else {
            setAdminName(token);
        }
    }, [router]);

    const fetchDestination = useCallback(async () => {
        try {
            const res = await fetch(`${API_BASE}/api/destinations/${slug}`);
            const data = await res.json();
            if (res.ok && data.data) {
                const d = data.data;
                setDestination(d);
                setName(d.name);
                setDescription(d.description);
                setCategory(d.category);
                setLocation(d.location);
                setMapsLink(d.maps_link || "");
            } else {
                toast.error("Destinasi tidak ditemukan.");
                router.push("/admin/destinasi");
            }
        } catch {
            toast.error("Gagal memuat data destinasi.");
        } finally {
            setIsLoading(false);
        }
    }, [slug, router]);

    useEffect(() => {
        fetchDestination();
    }, [fetchDestination]);

    const handleLogout = () => {
        localStorage.removeItem("admin_token");
        router.push("/admin/login");
        toast.info("Anda telah keluar sesi.");
    };

    const handleFileSelect = (type: "desktop" | "mobile") => (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
        if (!allowedTypes.includes(file.type)) {
            toast.error("Format file tidak didukung.");
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error("Ukuran file maksimal 5MB.");
            return;
        }
        if (type === "desktop") {
            setNewFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            setNewMobileFile(file);
            setMobilePreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSave = async () => {
        if (!name.trim()) {
            toast.error("Nama destinasi wajib diisi.");
            return;
        }

        setIsSaving(true);
        const formData = new FormData();
        formData.append("name", name);
        formData.append("description", description);
        formData.append("category", category);
        formData.append("location", location);
        formData.append("maps_link", mapsLink);
        if (newFile) {
            formData.append("file", newFile);
        }
        if (newMobileFile) {
            formData.append("file_mobile", newMobileFile);
        }

        try {
            const res = await fetch(`${API_BASE}/api/destinations/${slug}`, {
                method: "PUT",
                body: formData,
            });
            const data = await res.json();

            if (res.ok) {
                toast.success(data.message || "Destinasi berhasil diperbarui!");
                if (data.data?.slug && data.data.slug !== slug) {
                    router.push(`/admin/destinasi/${data.data.slug}`);
                } else {
                    fetchDestination();
                    setNewFile(null);
                    setPreviewUrl(null);
                    setNewMobileFile(null);
                    setMobilePreviewUrl(null);
                }
            } else {
                toast.error(data.message || "Gagal memperbarui destinasi.");
            }
        } catch {
            toast.error("Terjadi kesalahan jaringan.");
        } finally {
            setIsSaving(false);
        }
    };

    // Mock handlers for review
    const handleApproveTestimonial = (id: number) => {
        const testimonial = pendingTestimonials.find((t) => t.id === id);
        if (testimonial) {
            setApprovedTestimonials((prev) => [...prev, {
                ...testimonial,
                avatar: testimonial.name.split(" ").map((n: string) => n[0]).join("").substring(0,2).toUpperCase(),
                status: "approved"
            }]);
        }

        setPendingTestimonials((prev) => prev.filter((t) => t.id !== id));
        toast.success("Testimoni disetujui dan akan ditampilkan.");
    };

    const handleRejectTestimonial = (id: number) => {
        setPendingTestimonials((prev) => prev.filter((t) => t.id !== id));
        toast.error("Testimoni ditolak.");
    };

    const handleDeleteApprovedTestimonial = (id: number) => {
        setApprovedTestimonials((prev) => prev.filter((t) => t.id !== id));
        toast.success("Testimoni yang disetujui telah dihapus.");
    };

    const handleApprovePhoto = (id: number) => {
        const photo = pendingPhotos.find((p) => p.id === id);
        if (photo) {
            setAdminGallery((prev) => [...prev, { id: photo.id, url: photo.url }]);
        }
        setPendingPhotos((prev) => prev.filter((p) => p.id !== id));
        toast.success("Foto disetujui dan ditambahkan ke galeri.");
    };

    const handleRejectPhoto = (id: number) => {
        setPendingPhotos((prev) => prev.filter((p) => p.id !== id));
        toast.error("Foto kontribusi ditolak.");
    };

    const handleDeleteGalleryPhoto = async (id: number) => {
        if (!confirm("Hapus foto ini dari galeri?")) return;
        try {
            const res = await fetch(`${API_BASE}/api/gallery/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setAdminGallery((prev) => prev.filter((img) => img.id !== id));
                toast.success("Foto dihapus dari galeri.");
            } else {
                toast.error("Gagal menghapus foto.");
            }
        } catch {
            toast.error("Terjadi kesalahan jaringan.");
        }
    };

    const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch(`${API_BASE}/api/destinations/${slug}/images`, {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (res.ok && data.data) {
                setAdminGallery((prev) => [...prev, data.data]);
                toast.success("Foto berhasil ditambahkan ke galeri.");
            } else {
                toast.error(data.message || "Gagal mengupload foto.");
            }
        } catch {
            toast.error("Terjadi kesalahan jaringan.");
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50">
                <AdminSidebar adminName={adminName} onLogout={handleLogout} />
                <main className="md:ml-80 p-6 md:p-8 flex items-center justify-center h-screen">
                    <Loader2 className="w-8 h-8 animate-spin text-jeneponto-emerald" />
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminSidebar adminName={adminName} onLogout={handleLogout} />

            <main className="md:ml-80 p-6 md:p-8">
                {/* Header */}
                <header className="mb-8">
                    <Link
                        href="/admin/destinasi"
                        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-jeneponto-emerald transition-colors mb-4"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Kembali ke Manajemen Destinasi
                    </Link>
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-heading font-bold text-gray-900">
                            {destination?.name}
                        </h1>
                        <Badge
                            variant="outline"
                            className={
                                category === "Alam"
                                    ? "bg-green-50 text-green-700 border-green-200"
                                    : category === "Budaya"
                                    ? "bg-purple-50 text-purple-700 border-purple-200"
                                    : category === "Sejarah"
                                    ? "bg-amber-50 text-amber-700 border-amber-200"
                                    : "bg-orange-50 text-orange-700 border-orange-200"
                            }
                        >
                            {category}
                        </Badge>
                    </div>
                    <p className="text-gray-400 text-sm mt-1">Slug: /{destination?.slug}</p>
                </header>

                {/* ====== SECTION 1: INFO EDIT ====== */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="bg-white">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <FileText className="w-5 h-5 text-jeneponto-emerald" />
                                    Informasi Destinasi
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Nama Destinasi *</Label>
                                    <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama destinasi" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Deskripsi</Label>
                                    <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Deskripsi lengkap..." rows={5} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="flex items-center gap-1"><Tag className="w-3.5 h-3.5" /> Kategori</Label>
                                        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                            <option value="Alam">Alam</option>
                                            <option value="Budaya">Budaya</option>
                                            <option value="Sejarah">Sejarah</option>
                                            <option value="Kuliner">Kuliner</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Lokasi</Label>
                                        <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Contoh: Kec. Rumbia" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Link Google Maps</Label>
                                    <Input value={mapsLink} onChange={(e) => setMapsLink(e.target.value)} placeholder="https://maps.app.goo.gl/..." />
                                </div>
                            </CardContent>
                        </Card>

                        <Button onClick={handleSave} disabled={isSaving} className="w-full bg-jeneponto-emerald hover:bg-jeneponto-emerald/90 text-white" size="lg">
                            {isSaving ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" />Menyimpan...</>) : (<><Save className="w-4 h-4 mr-2" />Simpan Perubahan</>)}
                        </Button>
                    </div>

                    {/* Right — Dual Image Upload */}
                    <div className="space-y-6">
                        {/* Landscape / Desktop */}
                        <Card className="bg-white">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base">
                                    <ImagePlus className="w-5 h-5 text-jeneponto-emerald" />
                                    Foto Landscape
                                    <Badge variant="outline" className="text-xs ml-auto">Desktop</Badge>
                                </CardTitle>
                                <p className="text-xs text-gray-400 mt-1">Rasio 16:9 — tampil di layar desktop</p>
                            </CardHeader>
                            <CardContent>
                                {(previewUrl || destination?.image_url) ? (
                                    <div className="relative group mb-3">
                                        <img src={previewUrl || destination?.image_url || ""} alt={`${destination?.name} landscape`} className="w-full aspect-video object-cover rounded-xl border" />
                                        {previewUrl && (
                                            <div className="absolute top-2 left-2">
                                                <Badge className="bg-amber-500 text-white border-0 text-xs">Preview</Badge>
                                            </div>
                                        )}
                                        {previewUrl && (
                                            <button onClick={() => { setNewFile(null); setPreviewUrl(null); }} className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        )}
                                    </div>
                                ) : (
                                    <div className="w-full aspect-video bg-gray-100 rounded-xl flex items-center justify-center mb-3">
                                        <ImagePlus className="w-8 h-8 text-gray-300" />
                                    </div>
                                )}
                                <label htmlFor="dest-desktop-upload" className="flex items-center justify-center gap-2 w-full py-2 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer text-sm text-gray-500 hover:bg-gray-50 hover:border-jeneponto-emerald/50 transition-colors">
                                    <ImagePlus className="w-4 h-4" />
                                    {destination?.image_url ? "Ganti" : "Upload"}
                                </label>
                                <input id="dest-desktop-upload" type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFileSelect("desktop")} />
                            </CardContent>
                        </Card>

                        {/* Portrait / Mobile */}
                        <Card className="bg-white">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base">
                                    <ImagePlus className="w-5 h-5 text-jeneponto-emerald" />
                                    Foto Portrait
                                    <Badge variant="outline" className="text-xs ml-auto">Mobile</Badge>
                                </CardTitle>
                                <p className="text-xs text-gray-400 mt-1">Rasio 9:16 — tampil di layar mobile</p>
                            </CardHeader>
                            <CardContent>
                                {(mobilePreviewUrl || destination?.mobile_image_url) ? (
                                    <div className="relative group mb-3 max-w-[200px] mx-auto">
                                        <img src={mobilePreviewUrl || destination?.mobile_image_url || ""} alt={`${destination?.name} portrait`} className="w-full aspect-[9/16] object-cover rounded-xl border" />
                                        {mobilePreviewUrl && (
                                            <div className="absolute top-2 left-2">
                                                <Badge className="bg-amber-500 text-white border-0 text-xs">Preview</Badge>
                                            </div>
                                        )}
                                        {mobilePreviewUrl && (
                                            <button onClick={() => { setNewMobileFile(null); setMobilePreviewUrl(null); }} className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        )}
                                    </div>
                                ) : (
                                    <div className="w-full max-w-[200px] mx-auto aspect-[9/16] bg-gray-100 rounded-xl flex items-center justify-center mb-3">
                                        <ImagePlus className="w-8 h-8 text-gray-300" />
                                    </div>
                                )}
                                <label htmlFor="dest-mobile-upload" className="flex items-center justify-center gap-2 w-full py-2 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer text-sm text-gray-500 hover:bg-gray-50 hover:border-jeneponto-emerald/50 transition-colors">
                                    <ImagePlus className="w-4 h-4" />
                                    {destination?.mobile_image_url ? "Ganti" : "Upload"}
                                </label>
                                <input id="dest-mobile-upload" type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFileSelect("mobile")} />
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* ====== SECTION 2: GALERI DOKUMENTASI ADMIN ====== */}
                <Card className="bg-white mb-8">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <Camera className="w-5 h-5 text-jeneponto-emerald" />
                                Galeri Dokumentasi
                            </CardTitle>
                            <label htmlFor="gallery-upload" className="inline-flex items-center gap-1 text-sm text-jeneponto-emerald cursor-pointer hover:underline">
                                <ImagePlus className="w-4 h-4" />
                                Tambah Foto
                            </label>
                            <input id="gallery-upload" type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleGalleryUpload} />
                        </div>
                    </CardHeader>
                    <CardContent>
                        {adminGallery.length === 0 ? (
                            <div className="text-center py-8 text-gray-400">
                                <Camera className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">Belum ada foto di galeri. Klik &quot;Tambah Foto&quot; untuk memulai.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {adminGallery.map((img) => (
                                    <div key={img.id} className="relative group overflow-hidden rounded-xl">
                                        <img src={img.url} alt={`Gallery ${img.id}`} className="w-full aspect-square object-cover" />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                            <Button variant="outline" size="sm" className="bg-white/90 border-0 text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => handleDeleteGalleryPhoto(img.id)}>
                                                <Trash2 className="w-3.5 h-3.5 mr-1" />Hapus
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* ====== SECTION 3: MANAJEMEN TESTIMONI DISETUJUI ====== */}
                <Card className="bg-white mb-8">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <Star className="w-5 h-5 text-jeneponto-gold" />
                            Testimoni Disetujui (Ditampilkan ke User)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {approvedTestimonials.length === 0 ? (
                            <div className="text-center py-8 text-gray-400">
                                <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">Belum ada testimoni yang disetujui.</p>
                            </div>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-gray-50">
                                        <TableHead>Pengirim</TableHead>
                                        <TableHead>Rating</TableHead>
                                        <TableHead>Komentar</TableHead>
                                        <TableHead>Tanggal</TableHead>
                                        <TableHead className="text-right">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {approvedTestimonials.map((t) => (
                                        <TableRow key={t.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-full bg-jeneponto-emerald/10 flex items-center justify-center text-jeneponto-emerald text-xs font-bold shrink-0">
                                                        {t.avatar}
                                                    </div>
                                                    <span className="font-medium text-sm">{t.name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell><Stars rating={t.rating} /></TableCell>
                                            <TableCell className="max-w-[250px]">
                                                <p className="text-sm text-gray-600 truncate" title={t.comment}>{t.comment}</p>
                                            </TableCell>
                                            <TableCell className="text-sm text-gray-400">{t.date}</TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="outline" size="sm" className="border-destructive text-destructive hover:bg-destructive hover:text-white" onClick={() => handleDeleteApprovedTestimonial(t.id)} title="Hapus">
                                                    <Trash2 className="w-4 h-4 mr-1" /> Hapus
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </CardContent>
                </Card>

                {/* ====== SECTION 4: REVIEW TESTIMONI PENDING ====== */}
                <Card className="bg-white mb-8">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <MessageSquare className="w-5 h-5 text-jeneponto-emerald" />
                            Review Testimoni Pengunjung
                            {pendingTestimonials.length > 0 && (
                                <Badge className="bg-amber-100 text-amber-700 border-amber-200 ml-2" variant="outline">
                                    {pendingTestimonials.length} menunggu
                                </Badge>
                            )}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {pendingTestimonials.length === 0 ? (
                            <div className="text-center py-8 text-gray-400">
                                <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">Tidak ada testimoni yang perlu direview.</p>
                            </div>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-gray-50">
                                        <TableHead>Pengirim</TableHead>
                                        <TableHead>Rating</TableHead>
                                        <TableHead>Komentar</TableHead>
                                        <TableHead>Tanggal</TableHead>
                                        <TableHead className="text-right">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {pendingTestimonials.map((t) => (
                                        <TableRow key={t.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-full bg-jeneponto-emerald/10 flex items-center justify-center text-jeneponto-emerald text-xs font-bold shrink-0">
                                                        {t.name.split(" ").map((n) => n[0]).join("")}
                                                    </div>
                                                    <span className="font-medium text-sm">{t.name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell><Stars rating={t.rating} /></TableCell>
                                            <TableCell className="max-w-[250px]">
                                                <p className="text-sm text-gray-600 truncate" title={t.comment}>{t.comment}</p>
                                            </TableCell>
                                            <TableCell className="text-sm text-gray-400">{t.date}</TableCell>
                                            <TableCell className="text-right space-x-2">
                                                <Button variant="outline" size="sm" className="border-jeneponto-emerald text-jeneponto-emerald hover:bg-jeneponto-emerald hover:text-white" onClick={() => handleApproveTestimonial(t.id)} title="Setujui">
                                                    <Check className="w-4 h-4" />
                                                </Button>
                                                <Button variant="outline" size="sm" className="border-destructive text-destructive hover:bg-destructive hover:text-white" onClick={() => handleRejectTestimonial(t.id)} title="Tolak">
                                                    <X className="w-4 h-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </CardContent>
                </Card>

                {/* ====== SECTION 5: REVIEW KONTRIBUSI FOTO PENDING ====== */}
                <Card className="bg-white">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <Camera className="w-5 h-5 text-jeneponto-emerald" />
                            Review Kontribusi Foto
                            {pendingPhotos.length > 0 && (
                                <Badge className="bg-amber-100 text-amber-700 border-amber-200 ml-2" variant="outline">
                                    {pendingPhotos.length} menunggu
                                </Badge>
                            )}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {pendingPhotos.length === 0 ? (
                            <div className="text-center py-8 text-gray-400">
                                <Camera className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">Tidak ada kontribusi foto yang perlu direview.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                {pendingPhotos.map((p) => (
                                    <div key={p.id} className="rounded-xl border overflow-hidden bg-gray-50">
                                        <img src={p.url} alt={`Kontribusi ${p.contributor}`} className="w-full aspect-[4/3] object-cover" />
                                        <div className="p-3 space-y-2">
                                            <div className="flex items-center gap-2">
                                                <User className="w-3.5 h-3.5 text-gray-400" />
                                                <span className="text-sm font-medium">{p.contributor}</span>
                                            </div>
                                            <p className="text-xs text-gray-400">{p.date}</p>
                                            <div className="flex gap-2">
                                                <Button size="sm" className="flex-1 bg-jeneponto-emerald hover:bg-jeneponto-emerald/90 text-white text-xs" onClick={() => handleApprovePhoto(p.id)}>
                                                    <Check className="w-3.5 h-3.5 mr-1" />Setujui
                                                </Button>
                                                <Button variant="outline" size="sm" className="flex-1 border-destructive text-destructive hover:bg-destructive hover:text-white text-xs" onClick={() => handleRejectPhoto(p.id)}>
                                                    <X className="w-3.5 h-3.5 mr-1" />Tolak
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
