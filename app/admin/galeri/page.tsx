"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
    DialogClose,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Upload, Trash2, Pencil, ImagePlus, Loader2, GripVertical, AlertTriangle } from "lucide-react";
import AdminSidebar from "@/components/ui/sidebar-with-submenu";

const MAX_HERO_IMAGES = 10;

const API_BASE = "http://localhost:8081";

interface HeroImage {
    id: number;
    url: string;
    caption: string;
    sort_order: number;
}

export default function AdminGaleri() {
    const router = useRouter();
    const [adminName, setAdminName] = useState("Admin");
    const [images, setImages] = useState<HeroImage[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUploading, setIsUploading] = useState(false);

    // Upload form state
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [caption, setCaption] = useState("");

    // Edit state
    const [editingImage, setEditingImage] = useState<HeroImage | null>(null);
    const [editCaption, setEditCaption] = useState("");
    const [editSortOrder, setEditSortOrder] = useState(0);

    // Protect Route
    useEffect(() => {
        const token = localStorage.getItem("admin_token");
        if (!token) {
            router.push("/admin/login");
        } else {
            setAdminName(token);
        }
    }, [router]);

    const fetchImages = useCallback(async () => {
        try {
            const res = await fetch(`${API_BASE}/api/hero-images`);
            const data = await res.json();
            if (res.ok && data.data) {
                setImages(data.data);
            } else {
                setImages([]);
            }
        } catch {
            toast.error("Gagal memuat galeri. Pastikan backend aktif.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchImages();
    }, [fetchImages]);

    const handleLogout = () => {
        localStorage.removeItem("admin_token");
        router.push("/admin/login");
        toast.info("Anda telah keluar sesi.");
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file type
        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
        if (!allowedTypes.includes(file.type)) {
            toast.error("Format file tidak didukung. Gunakan JPG, PNG, atau WebP.");
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            toast.error("Ukuran file maksimal 5MB.");
            return;
        }

        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
    };

    const isMaxReached = images.length >= MAX_HERO_IMAGES;

    const handleUpload = async () => {
        if (!selectedFile) {
            toast.error("Pilih file gambar terlebih dahulu.");
            return;
        }

        if (isMaxReached) {
            toast.error(`Maksimal ${MAX_HERO_IMAGES} foto. Hapus foto lama sebelum menambah yang baru.`);
            return;
        }

        setIsUploading(true);
        const formData = new FormData();
        formData.append("file", selectedFile);
        formData.append("caption", caption);
        formData.append("sort_order", String(images.length));

        try {
            const res = await fetch(`${API_BASE}/api/hero-images`, {
                method: "POST",
                body: formData,
            });
            const data = await res.json();

            if (res.ok) {
                toast.success(data.message || "Foto berhasil diupload!");
                setSelectedFile(null);
                setPreviewUrl(null);
                setCaption("");
                fetchImages();
            } else {
                toast.error(data.message || "Gagal mengupload foto.");
            }
        } catch {
            toast.error("Terjadi kesalahan jaringan.");
        } finally {
            setIsUploading(false);
        }
    };

    const handleDelete = async (id: number) => {
        try {
            const res = await fetch(`${API_BASE}/api/hero-images/${id}`, {
                method: "DELETE",
            });
            const data = await res.json();

            if (res.ok) {
                toast.success(data.message || "Foto berhasil dihapus.");
                fetchImages();
            } else {
                toast.error(data.message || "Gagal menghapus foto.");
            }
        } catch {
            toast.error("Terjadi kesalahan jaringan.");
        }
    };

    const handleEditOpen = (img: HeroImage) => {
        setEditingImage(img);
        setEditCaption(img.caption);
        setEditSortOrder(img.sort_order);
    };

    const handleEditSave = async () => {
        if (!editingImage) return;

        try {
            const res = await fetch(`${API_BASE}/api/hero-images/${editingImage.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    caption: editCaption,
                    sort_order: editSortOrder,
                }),
            });
            const data = await res.json();

            if (res.ok) {
                toast.success(data.message || "Data foto diperbarui.");
                setEditingImage(null);
                fetchImages();
            } else {
                toast.error(data.message || "Gagal memperbarui data.");
            }
        } catch {
            toast.error("Terjadi kesalahan jaringan.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminSidebar adminName={adminName} onLogout={handleLogout} />

            <main className="md:ml-80 p-6 md:p-8">
                {/* Header */}
                <header className="mb-8">
                    <h1 className="text-3xl font-heading font-bold text-gray-900">Galeri Foto Hero</h1>
                    <p className="text-gray-500 mt-1">
                        Kelola foto-foto yang ditampilkan di hero section halaman utama (maks. {MAX_HERO_IMAGES} foto).
                    </p>
                </header>

                {/* Upload Section */}
                <Card className={`mb-8 border-dashed border-2 bg-white ${isMaxReached ? 'border-amber-300 bg-amber-50/30' : 'border-gray-200'}`}>
                    <CardContent className="pt-6">
                        {isMaxReached && (
                            <div className="flex items-center gap-2 mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-700 text-sm">
                                <AlertTriangle className="w-4 h-4 shrink-0" />
                                <span>Batas maksimal {MAX_HERO_IMAGES} foto tercapai. Hapus foto lama untuk menambah yang baru.</span>
                            </div>
                        )}
                        <div className="flex flex-col md:flex-row gap-6 items-start">
                            {/* File Selector & Preview */}
                            <div className="flex-1 w-full">
                                <Label htmlFor="hero-upload" className="text-sm font-medium text-gray-700 mb-2 block">
                                    Upload Foto Baru
                                </Label>

                                {previewUrl ? (
                                    <div className="relative group">
                                        <img
                                            src={previewUrl}
                                            alt="Preview"
                                            className="w-full max-h-48 object-cover rounded-xl border"
                                        />
                                        <button
                                            onClick={() => {
                                                setSelectedFile(null);
                                                setPreviewUrl(null);
                                            }}
                                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                ) : (
                                    <label
                                        htmlFor={isMaxReached ? undefined : "hero-upload"}
                                        className={`flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-xl transition-colors ${
                                            isMaxReached
                                                ? 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-60'
                                                : 'border-gray-300 cursor-pointer bg-gray-50 hover:bg-gray-100'
                                        }`}
                                    >
                                        <ImagePlus className="w-10 h-10 text-gray-400 mb-2" />
                                        <span className="text-sm text-gray-500">
                                            {isMaxReached ? 'Batas foto tercapai' : 'Klik untuk memilih gambar'}
                                        </span>
                                        <span className="text-xs text-gray-400 mt-1">JPG, PNG, WebP (maks. 5MB)</span>
                                    </label>
                                )}

                                <input
                                    id="hero-upload"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    className="hidden"
                                    onChange={handleFileSelect}
                                    disabled={isMaxReached}
                                />
                            </div>

                            {/* Caption & Upload Button */}
                            <div className="flex-1 w-full space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="caption">Keterangan (Opsional)</Label>
                                    <Input
                                        id="caption"
                                        placeholder="Contoh: Pantai Apparalang saat sunset"
                                        value={caption}
                                        onChange={(e) => setCaption(e.target.value)}
                                        disabled={isMaxReached}
                                    />
                                </div>

                                <Button
                                    onClick={handleUpload}
                                    disabled={!selectedFile || isUploading || isMaxReached}
                                    className="w-full bg-jeneponto-emerald hover:bg-jeneponto-emerald/90 text-white"
                                >
                                    {isUploading ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Mengupload...
                                        </>
                                    ) : (
                                        <>
                                            <Upload className="w-4 h-4 mr-2" />
                                            Upload Foto ({images.length}/{MAX_HERO_IMAGES})
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Image Gallery Grid */}
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Foto Terpasang ({images.length}/{MAX_HERO_IMAGES})
                    </h2>
                </div>

                {isLoading ? (
                    <div className="flex items-center justify-center h-48">
                        <Loader2 className="w-8 h-8 animate-spin text-jeneponto-emerald" />
                    </div>
                ) : images.length === 0 ? (
                    <Card className="bg-white">
                        <CardContent className="flex flex-col items-center justify-center h-48 text-gray-400">
                            <ImagePlus className="w-12 h-12 mb-3" />
                            <p className="text-sm">Belum ada foto. Upload foto pertama untuk hero section.</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {images.map((img) => (
                            <Card
                                key={img.id}
                                className="group relative overflow-hidden bg-white hover:shadow-lg transition-shadow"
                            >
                                <div className="aspect-[3/4] relative">
                                    <img
                                        src={img.url}
                                        alt={img.caption || `Hero image ${img.id}`}
                                        className="w-full h-full object-cover"
                                    />

                                    {/* Overlay Actions */}
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                                        {/* Edit Button — opens dialog */}
                                        <Dialog
                                            open={editingImage?.id === img.id}
                                            onOpenChange={(open) => {
                                                if (open) {
                                                    handleEditOpen(img);
                                                } else {
                                                    setEditingImage(null);
                                                }
                                            }}
                                        >
                                            <DialogTrigger
                                                render={
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="bg-white/90 hover:bg-white border-0"
                                                    />
                                                }
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>Edit Foto Hero</DialogTitle>
                                                    <DialogDescription>
                                                        Ubah keterangan dan urutan tampil foto ini.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <div className="space-y-4 py-4">
                                                    <div className="space-y-2">
                                                        <Label>Keterangan</Label>
                                                        <Input
                                                            value={editCaption}
                                                            onChange={(e) => setEditCaption(e.target.value)}
                                                            placeholder="Keterangan foto"
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <Label>Urutan Tampil</Label>
                                                        <Input
                                                            type="number"
                                                            value={editSortOrder}
                                                            onChange={(e) => setEditSortOrder(Number(e.target.value))}
                                                            min={0}
                                                        />
                                                    </div>
                                                </div>
                                                <DialogFooter>
                                                    <DialogClose render={<Button variant="outline" />}>
                                                        Batal
                                                    </DialogClose>
                                                    <DialogClose
                                                        render={
                                                            <Button className="bg-jeneponto-emerald hover:bg-jeneponto-emerald/90 text-white" />
                                                        }
                                                        onClick={handleEditSave}
                                                    >
                                                        Simpan
                                                    </DialogClose>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>

                                        {/* Delete Button */}
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="bg-white/90 hover:bg-red-50 border-0 text-red-500 hover:text-red-600"
                                            onClick={() => handleDelete(img.id)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>

                                {/* Caption & Order */}
                                <CardContent className="p-3">
                                    <p className="text-sm text-gray-700 truncate">
                                        {img.caption || <span className="text-gray-400 italic">Tanpa keterangan</span>}
                                    </p>
                                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                                        <GripVertical className="w-3 h-3" />
                                        Urutan: {img.sort_order}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
