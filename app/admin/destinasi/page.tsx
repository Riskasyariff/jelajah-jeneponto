"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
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
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Plus, Trash2, ExternalLink, ImagePlus, Loader2, MapPin, Heart } from "lucide-react";
import AdminSidebar from "@/components/ui/sidebar-with-submenu";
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
    is_favorite: boolean;
    created_at: string;
}

export default function AdminDestinasi() {
    const router = useRouter();
    const [adminName, setAdminName] = useState("Admin");
    const [destinations, setDestinations] = useState<Destination[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    // Form state
    const [formName, setFormName] = useState("");
    const [formDescription, setFormDescription] = useState("");
    const [formCategory, setFormCategory] = useState("Alam");
    const [formLocation, setFormLocation] = useState("");
    const [formMapsLink, setFormMapsLink] = useState("");
    const [formFile, setFormFile] = useState<File | null>(null);
    const [formPreview, setFormPreview] = useState<string | null>(null);

    useEffect(() => {
        const token = localStorage.getItem("admin_token");
        if (!token) {
            router.push("/admin/login");
        } else {
            setAdminName(token);
        }
    }, [router]);

    const fetchDestinations = useCallback(async () => {
        try {
            const res = await fetch(`${API_BASE}/api/destinations`);
            const data = await res.json();
            if (res.ok && data.data) {
                setDestinations(data.data);
            } else {
                setDestinations([]);
            }
        } catch {
            toast.error("Gagal memuat destinasi. Pastikan backend aktif.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDestinations();
    }, [fetchDestinations]);

    const handleLogout = () => {
        localStorage.removeItem("admin_token");
        router.push("/admin/login");
        toast.info("Anda telah keluar sesi.");
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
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
        setFormFile(file);
        setFormPreview(URL.createObjectURL(file));
    };

    const resetForm = () => {
        setFormName("");
        setFormDescription("");
        setFormCategory("Alam");
        setFormLocation("");
        setFormMapsLink("");
        setFormFile(null);
        setFormPreview(null);
    };

    const handleCreate = async () => {
        if (!formName.trim()) {
            toast.error("Nama destinasi wajib diisi.");
            return;
        }

        setIsSubmitting(true);
        const formData = new FormData();
        formData.append("name", formName);
        formData.append("description", formDescription);
        formData.append("category", formCategory);
        formData.append("location", formLocation);
        formData.append("maps_link", formMapsLink);
        if (formFile) {
            formData.append("file", formFile);
        }

        try {
            const res = await fetch(`${API_BASE}/api/destinations`, {
                method: "POST",
                body: formData,
            });
            const data = await res.json();

            if (res.ok) {
                toast.success(data.message || "Destinasi berhasil ditambahkan!");
                resetForm();
                setIsDialogOpen(false);
                fetchDestinations();
            } else {
                toast.error(data.message || "Gagal menambahkan destinasi.");
            }
        } catch {
            toast.error("Terjadi kesalahan jaringan.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (slug: string, name: string) => {
        if (!confirm(`Hapus destinasi "${name}"?`)) return;

        try {
            const res = await fetch(`${API_BASE}/api/destinations/${slug}`, {
                method: "DELETE",
            });
            const data = await res.json();
            if (res.ok) {
                toast.success(data.message || "Destinasi berhasil dihapus.");
                fetchDestinations();
            } else {
                toast.error(data.message || "Gagal menghapus destinasi.");
            }
        } catch {
            toast.error("Terjadi kesalahan jaringan.");
        }
    };

    const handleToggleFavorite = async (slug: string) => {
        try {
            const res = await fetch(`${API_BASE}/api/destinations/${slug}/favorite`, {
                method: "PATCH",
            });
            const data = await res.json();
            if (res.ok) {
                toast.success(data.message || "Status favorit diperbarui.");
                fetchDestinations();
            } else {
                toast.error(data.message || "Gagal memperbarui status favorit.");
            }
        } catch {
            toast.error("Terjadi kesalahan jaringan saat memperbarui favorit.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminSidebar adminName={adminName} onLogout={handleLogout} />

            <main className="md:ml-80 p-6 md:p-8">
                <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-heading font-bold text-gray-900">Manajemen Destinasi</h1>
                        <p className="text-gray-500 mt-1">
                            Kelola semua destinasi wisata yang ditampilkan di website.
                        </p>
                    </div>

                    {/* Add Destination Dialog */}
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger
                            render={
                                <Button className="bg-jeneponto-emerald hover:bg-jeneponto-emerald/90 text-white" />
                            }
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Tambah Destinasi
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Tambah Destinasi Baru</DialogTitle>
                                <DialogDescription>
                                    Masukkan informasi destinasi wisata Jeneponto.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
                                <div className="space-y-2">
                                    <Label>Nama Destinasi *</Label>
                                    <Input
                                        value={formName}
                                        onChange={(e) => setFormName(e.target.value)}
                                        placeholder="Contoh: Air Terjun Tama'lulua"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Deskripsi</Label>
                                    <Textarea
                                        value={formDescription}
                                        onChange={(e) => setFormDescription(e.target.value)}
                                        placeholder="Deskripsi singkat tentang destinasi ini..."
                                        rows={3}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Kategori</Label>
                                        <select
                                            value={formCategory}
                                            onChange={(e) => setFormCategory(e.target.value)}
                                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                        >
                                            <option value="Alam">Alam</option>
                                            <option value="Budaya">Budaya</option>
                                            <option value="Sejarah">Sejarah</option>
                                            <option value="Kuliner">Kuliner</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Lokasi</Label>
                                        <Input
                                            value={formLocation}
                                            onChange={(e) => setFormLocation(e.target.value)}
                                            placeholder="Contoh: Kec. Rumbia"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Link Google Maps</Label>
                                    <Input
                                        value={formMapsLink}
                                        onChange={(e) => setFormMapsLink(e.target.value)}
                                        placeholder="https://maps.app.goo.gl/..."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Foto Destinasi</Label>
                                    {formPreview ? (
                                        <div className="relative group">
                                            <img
                                                src={formPreview}
                                                alt="Preview"
                                                className="w-full h-32 object-cover rounded-lg border"
                                            />
                                            <button
                                                onClick={() => {
                                                    setFormFile(null);
                                                    setFormPreview(null);
                                                }}
                                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <Trash2 className="w-3 h-3" />
                                            </button>
                                        </div>
                                    ) : (
                                        <label
                                            htmlFor="dest-upload"
                                            className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
                                        >
                                            <ImagePlus className="w-6 h-6 text-gray-400 mb-1" />
                                            <span className="text-xs text-gray-500">Klik untuk pilih gambar</span>
                                        </label>
                                    )}
                                    <input
                                        id="dest-upload"
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        className="hidden"
                                        onChange={handleFileSelect}
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <DialogClose render={<Button variant="outline" />}>
                                    Batal
                                </DialogClose>
                                <Button
                                    className="bg-jeneponto-emerald hover:bg-jeneponto-emerald/90 text-white"
                                    onClick={handleCreate}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Menyimpan...
                                        </>
                                    ) : (
                                        "Simpan Destinasi"
                                    )}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </header>

                {/* Destinations Table */}
                <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-gray-50">
                                <TableHead className="w-[60px]">Foto</TableHead>
                                <TableHead>Nama Destinasi</TableHead>
                                <TableHead>Kategori</TableHead>
                                <TableHead>Lokasi</TableHead>
                                <TableHead>Dibuat</TableHead>
                                <TableHead className="text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-48 text-center">
                                        <Loader2 className="w-6 h-6 animate-spin text-jeneponto-emerald mx-auto" />
                                    </TableCell>
                                </TableRow>
                            ) : destinations.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-48 text-center text-gray-400">
                                        <MapPin className="w-10 h-10 mx-auto mb-2 opacity-50" />
                                        Belum ada destinasi. Klik &quot;Tambah Destinasi&quot; untuk memulai.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                destinations.map((dest) => (
                                    <TableRow key={dest.id}>
                                        <TableCell>
                                            {dest.image_url ? (
                                                <img
                                                    src={dest.image_url}
                                                    alt={dest.name}
                                                    className="w-12 h-12 object-cover rounded-lg"
                                                />
                                            ) : (
                                                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                                                    <MapPin className="w-5 h-5 text-gray-300" />
                                                </div>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <p className="font-medium">{dest.name}</p>
                                            <p className="text-xs text-gray-400">/{dest.slug}</p>
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant="outline"
                                                className={
                                                    dest.category === "Alam"
                                                        ? "bg-green-50 text-green-700 border-green-200"
                                                        : dest.category === "Budaya"
                                                            ? "bg-purple-50 text-purple-700 border-purple-200"
                                                            : dest.category === "Sejarah"
                                                                ? "bg-amber-50 text-amber-700 border-amber-200"
                                                                : "bg-orange-50 text-orange-700 border-orange-200"
                                                }
                                            >
                                                {dest.category}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-sm text-gray-500">
                                            {dest.location || "-"}
                                        </TableCell>
                                        <TableCell className="text-sm text-gray-400">
                                            {dest.created_at}
                                        </TableCell>
                                        <TableCell className="text-right space-x-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className={`border-pink-200 hover:bg-pink-50 hover:text-pink-600 transition-colors ${dest.is_favorite ? "text-pink-500 bg-pink-50" : "text-gray-400"}`}
                                                onClick={() => handleToggleFavorite(dest.slug)}
                                                title={dest.is_favorite ? "Hapus dari Favorit" : "Jadikan Favorit"}
                                            >
                                                <Heart className="w-4 h-4" fill={dest.is_favorite ? "currentColor" : "none"} />
                                            </Button>
                                            <Link href={`/admin/destinasi/${dest.slug}`}>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="border-jeneponto-emerald text-jeneponto-emerald hover:bg-jeneponto-emerald hover:text-white transition-colors"
                                                    title="Edit Detail"
                                                >
                                                    <ExternalLink className="w-4 h-4" />
                                                </Button>
                                            </Link>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="border-destructive text-destructive hover:bg-destructive hover:text-white transition-colors"
                                                onClick={() => handleDelete(dest.slug, dest.name)}
                                                title="Hapus"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </main>
        </div>
    );
}
