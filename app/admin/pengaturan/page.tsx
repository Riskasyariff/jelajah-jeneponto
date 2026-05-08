"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import AdminSidebar from "@/components/ui/sidebar-with-submenu";

const API_BASE = "http://localhost:8081";

export default function AdminSettings() {
    const router = useRouter();
    const [adminName, setAdminName] = useState("Admin");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("admin_token");
        if (!token) {
            router.push("/admin/login");
        } else {
            setAdminName(token);
        }
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem("admin_token");
        router.push("/admin/login");
        toast.info("Anda telah keluar sesi.");
    };

    const handleUpdateSettings = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password && password !== confirmPassword) {
            toast.error("Password dan konfirmasi password tidak cocok!");
            return;
        }

        setIsLoading(true);

        try {
            const res = await fetch(`${API_BASE}/api/settings`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    current_username: adminName,
                    new_email: email,
                    new_password: password,
                }),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success(data.message || "Pengaturan berhasil diperbarui!");
                setPassword("");
                setConfirmPassword("");
            } else {
                toast.error(data.message || "Gagal memperbarui pengaturan.");
            }
        } catch (error) {
            toast.error("Terjadi kesalahan jaringan.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminSidebar adminName={adminName} onLogout={handleLogout} />

            <main className="md:ml-80 p-6 md:p-8">
                <header className="mb-6">
                    <h1 className="text-3xl font-heading font-bold text-gray-900">Pengaturan Akun</h1>
                    <p className="text-gray-500 mt-1">
                        Perbarui informasi email dan password untuk akun admin Anda.
                    </p>
                </header>

                <Card className="max-w-2xl border-border/50 shadow-sm">
                    <CardHeader>
                        <CardTitle>Profil Admin</CardTitle>
                        <CardDescription>
                            Pastikan Anda menggunakan email yang valid dan password yang kuat.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleUpdateSettings} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email Baru</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Masukkan email baru..."
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                <p className="text-xs text-gray-500">
                                    Email ini akan digunakan untuk notifikasi sistem. Username login Anda tetap {adminName}.
                                </p>
                            </div>

                            <div className="pt-4 border-t border-gray-100">
                                <h3 className="text-sm font-medium mb-4">Ubah Password (Opsional)</h3>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="password">Password Baru</Label>
                                        <Input
                                            id="password"
                                            type="password"
                                            placeholder="Kosongkan jika tidak ingin mengubah password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="confirmPassword">Konfirmasi Password Baru</Label>
                                        <Input
                                            id="confirmPassword"
                                            type="password"
                                            placeholder="Ulangi password baru"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end">
                                <Button
                                    type="submit"
                                    className="bg-jeneponto-emerald hover:bg-jeneponto-emerald/90 text-white"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Menyimpan...
                                        </>
                                    ) : "Simpan Perubahan"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
