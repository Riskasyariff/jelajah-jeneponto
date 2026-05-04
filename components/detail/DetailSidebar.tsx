"use client";

import { WisataDetail } from "@/lib/data/wisata";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Navigation, CheckCircle2, XCircle } from "lucide-react";
import { FacilityGrid } from "./FacilityGrid";

export function DetailSidebar({ wisata }: { wisata: WisataDetail }) {
    return (
        <aside className="sticky top-24 flex flex-col gap-6">
            <Card className="overflow-hidden border-none shadow-md">
                {/* Embedded Maps Placeholder using iframe */}
                <div className="h-64 w-full bg-muted relative">
                    <iframe
                        src={wisata.location.mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        aria-hidden="false"
                        tabIndex={0}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`Peta Lokasi ${wisata.name}`}
                        className="absolute inset-0"
                    />
                </div>

                <CardContent className="p-6">
                    <CardTitle className="text-xl mb-4 font-heading">Informasi Kunjungan</CardTitle>

                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <Clock className="w-5 h-5 text-jeneponto-gold shrink-0 mt-0.5" />
                            <div>
                                <p className="font-semibold text-sm">Waktu Terbaik</p>
                                <p className="text-sm text-muted-foreground">{wisata.bestTimeToVisit}</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Navigation className="w-5 h-5 text-jeneponto-gold shrink-0 mt-0.5" />
                            <div>
                                <p className="font-semibold text-sm">Akses & Kondisi Fisik</p>
                                <ul className="text-sm text-muted-foreground mt-1 space-y-1.5 flex flex-col">
                                    {wisata.accessibility.map((item, idx) => (
                                        <li key={idx} className="flex gap-2">
                                            {item.toLowerCase().includes("tidak") || item.toLowerCase().includes("belum")
                                                ? <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                                                : <CheckCircle2 className="w-4 h-4 text-jeneponto-emerald shrink-0 mt-0.5" />
                                            }
                                            <span className="leading-tight">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Vibes & Facilities */}
            <Card className="border-none shadow-md">
                <CardContent className="p-6">
                    <FacilityGrid wisata={wisata} />
                </CardContent>
            </Card>
        </aside>
    );
}
