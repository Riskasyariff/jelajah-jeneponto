"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Lock, User, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminLogin() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const res = await fetch("http://localhost:8081/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, password }),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success(data.message || "Berhasil login!");
                // Simpan state di localstorage
                localStorage.setItem("admin_token", data.user);

                // Redirect ke dashboard
                router.push("/admin/dashboard");
            } else {
                toast.error(data.message || "Gagal masuk, periksa kembali username/password.");
            }
        } catch (error) {
            toast.error("Terjadi kesalahan jaringan. Pastikan backend aktif.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-muted/40 p-4 relative overflow-hidden">
            {/* Dekorasi Background */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-jeneponto-emerald/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-jeneponto-gold/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

            <Card className="w-full max-w-md shadow-xl border-border/50 relative z-10 backdrop-blur-sm bg-background/95">
                <CardHeader className="space-y-3 pb-6 text-center">
                    <div className="w-12 h-12 bg-jeneponto-emerald/10 text-jeneponto-emerald rounded-full flex items-center justify-center mx-auto mb-2">
                        <Lock className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-2xl font-heading font-bold">Admin Portal</CardTitle>
                    <CardDescription>Masuk untuk mengelola ulasan dan testimoni Jelajah Jeneponto.</CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>
                            <div className="relative">
                                <User className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                                <Input
                                    id="username"
                                    placeholder="Masukkan username"
                                    className="pl-10"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Masukkan password"
                                    className="pl-10"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-jeneponto-emerald hover:bg-jeneponto-emerald/90 text-white mt-6"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Loading...
                                </>
                            ) : "Masuk"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
}
