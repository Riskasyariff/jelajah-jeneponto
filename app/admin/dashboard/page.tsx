"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Trash2, Loader2, ImagePlus } from "lucide-react";
import { toast } from "sonner";
import AdminSidebar from "@/components/ui/sidebar-with-submenu";

const API_BASE = "http://localhost:8081";
const MAX_CULTURAL_IMAGES = 7;

interface CulturalImage {
    id: number;
    url: string;
    caption: string;
    sort_order: number;
}

// Bento grid layout — posisi dan ukuran untuk setiap slot (max 7)
const bentoSlots = [
    { className: "col-span-1 row-span-2", aspect: "aspect-[3/4]" },       // Slot 0 — tall left
    { className: "col-span-2 row-span-1", aspect: "aspect-[16/9]" },      // Slot 1 — wide top
    { className: "col-span-1 row-span-1", aspect: "aspect-square" },      // Slot 2
    { className: "col-span-1 row-span-1", aspect: "aspect-square" },      // Slot 3
    { className: "col-span-1 row-span-1", aspect: "aspect-square" },      // Slot 4
    { className: "col-span-1 row-span-1", aspect: "aspect-[4/3]" },       // Slot 5
    { className: "col-span-1 row-span-1", aspect: "aspect-[4/3]" },       // Slot 6
];

export default function AdminDashboard() {
    const router = useRouter();
    const [adminName, setAdminName] = useState("Admin");

    // Cultural gallery state
    const [culturalImages, setCulturalImages] = useState<CulturalImage[]>([]);
    const [isLoadingCultural, setIsLoadingCultural] = useState(true);
    const [uploadingSlot, setUploadingSlot] = useState<number | null>(null);

    useEffect(() => {
        const token = localStorage.getItem("admin_token");
        if (!token) {
            router.push("/admin/login");
        } else {
            setAdminName(token);
        }
    }, [router]);

    const fetchCulturalImages = useCallback(async () => {
        try {
            const res = await fetch(`${API_BASE}/api/cultural-images`);
            const data = await res.json();
            if (res.ok && data.data) {
                setCulturalImages(data.data);
            } else {
                setCulturalImages([]);
            }
        } catch {
            // Silent — tampilkan slot kosong
        } finally {
            setIsLoadingCultural(false);
        }
    }, []);

    useEffect(() => {
        fetchCulturalImages();
    }, [fetchCulturalImages]);

    const handleLogout = () => {
        localStorage.removeItem("admin_token");
        router.push("/admin/login");
        toast.info("Anda telah keluar sesi.");
    };

    const handleCulturalUpload = async (slotIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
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

        setUploadingSlot(slotIndex);

        const formData = new FormData();
        formData.append("file", file);
        formData.append("caption", `Galeri Budaya ${slotIndex + 1}`);
        formData.append("sort_order", String(slotIndex));

        try {
            const res = await fetch(`${API_BASE}/api/cultural-images`, {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (res.ok) {
                toast.success(data.message || "Foto berhasil diupload!");
                fetchCulturalImages();
            } else {
                toast.error(data.message || "Gagal mengupload foto.");
            }
        } catch {
            toast.error("Terjadi kesalahan jaringan.");
        } finally {
            setUploadingSlot(null);
        }
    };

    const handleCulturalDelete = async (id: number) => {
        try {
            const res = await fetch(`${API_BASE}/api/cultural-images/${id}`, { method: "DELETE" });
            const data = await res.json();
            if (res.ok) {
                toast.success(data.message || "Foto dihapus.");
                fetchCulturalImages();
            } else {
                toast.error(data.message || "Gagal menghapus.");
            }
        } catch {
            toast.error("Terjadi kesalahan jaringan.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminSidebar adminName={adminName} onLogout={handleLogout} />

            <main className="md:ml-80 p-6 md:p-8">
                {/* ===== Galeri Budaya Section ===== */}
                <section>
                    <header className="mb-6">
                        <h1 className="text-3xl font-heading font-bold text-gray-900">Galeri Budaya Jeneponto</h1>
                        <p className="text-gray-500 mt-1">
                            Upload foto untuk ditampilkan di section Galeri Budaya halaman utama (maks. {MAX_CULTURAL_IMAGES} foto).
                        </p>
                    </header>

                    {isLoadingCultural ? (
                        <div className="flex items-center justify-center h-48">
                            <Loader2 className="w-8 h-8 animate-spin text-jeneponto-emerald" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-3 gap-3 auto-rows-auto">
                            {bentoSlots.map((slot, idx) => {
                                const img = culturalImages[idx];

                                return (
                                    <div key={idx} className={`${slot.className} relative`}>
                                        {img ? (
                                            /* Filled slot */
                                            <div className={`relative group w-full h-full overflow-hidden rounded-xl bg-gray-100 ${slot.aspect}`}>
                                                <img
                                                    src={img.url}
                                                    alt={img.caption || `Budaya ${idx + 1}`}
                                                    className="w-full h-full object-cover"
                                                />
                                                {/* Hover overlay */}
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="bg-white/90 hover:bg-red-50 border-0 text-red-500 hover:text-red-600"
                                                        onClick={() => handleCulturalDelete(img.id)}
                                                    >
                                                        <Trash2 className="w-4 h-4 mr-1" />
                                                        Hapus
                                                    </Button>
                                                </div>
                                            </div>
                                        ) : (
                                            /* Empty slot — upload placeholder */
                                            <label
                                                htmlFor={`cultural-upload-${idx}`}
                                                className={`flex flex-col items-center justify-center w-full h-full rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-jeneponto-emerald/40 cursor-pointer transition-colors ${slot.aspect}`}
                                            >
                                                {uploadingSlot === idx ? (
                                                    <Loader2 className="w-6 h-6 animate-spin text-jeneponto-emerald" />
                                                ) : (
                                                    <>
                                                        <ImagePlus className="w-8 h-8 text-gray-300 mb-2" />
                                                        <span className="text-sm text-gray-400 font-medium">upload gambar</span>
                                                    </>
                                                )}
                                                <input
                                                    id={`cultural-upload-${idx}`}
                                                    type="file"
                                                    accept="image/jpeg,image/png,image/webp"
                                                    className="hidden"
                                                    onChange={(e) => handleCulturalUpload(idx, e)}
                                                    disabled={uploadingSlot !== null}
                                                />
                                            </label>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}
