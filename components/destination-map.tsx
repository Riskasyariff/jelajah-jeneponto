"use client";

import { MapPin } from "lucide-react";

interface DestinationMapProps {
    /** Nama destinasi untuk ditampilkan di heading */
    name: string;
    /** Lokasi/alamat destinasi (digunakan untuk Google Maps query) */
    location: string;
}

export default function DestinationMap({ name, location }: DestinationMapProps) {
    // Build Google Maps embed URL dari lokasi
    const query = encodeURIComponent(`${name}, ${location}, Jeneponto, Sulawesi Selatan`);
    const mapSrc = `https://www.google.com/maps?q=${query}&output=embed`;

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 text-jeneponto-emerald" />
                <span>{location}, Jeneponto, Sulawesi Selatan</span>
            </div>
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border bg-gray-100">
                <iframe
                    src={mapSrc}
                    className="absolute inset-0 w-full h-full"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Peta lokasi ${name}`}
                />
            </div>
        </div>
    );
}
