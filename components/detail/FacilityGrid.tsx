import { WisataDetail } from "@/lib/data/wisata";
import { Badge } from "@/components/ui/badge";
import { Coffee, Car, Map, Utensils, Moon, Info, Camera, Tent, AlertTriangle } from "lucide-react";

// Map available string facilities to matching icons intelligently
const FacilityIconMap: Record<string, React.ReactNode> = {
    "Area Parkir": <Car className="w-5 h-5" />,
    "Warung Makanan Ringan": <Utensils className="w-5 h-5" />,
    "Gazebo Istirahat": <Tent className="w-5 h-5" />,
    "Titik Spot Foto": <Camera className="w-5 h-5" />,
    "Toilet Umum": <AlertTriangle className="w-5 h-5" />, // Or another pertinent icon
    "Musholla": <Moon className="w-5 h-5" />,
    "Pusat Informasi": <Info className="w-5 h-5" />,
    "Pusat Oleh-Oleh": <Map className="w-5 h-5" />
};

export function FacilityGrid({ wisata }: { wisata: WisataDetail }) {
    return (
        <div className="space-y-8">
            {/* Vibe Markers */}
            <div>
                <h4 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-4">Vibe & Suasana</h4>
                <div className="flex flex-wrap gap-2">
                    {wisata.vibes.map(vibe => (
                        <Badge key={vibe} variant="secondary" className="bg-jeneponto-gold/20 text-jeneponto-gold hover:bg-jeneponto-gold/30">
                            {vibe}
                        </Badge>
                    ))}
                </div>
            </div>

            {/* Facility Grid */}
            <div className="pt-6 border-t">
                <h4 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-4">Fasilitas Tersedia</h4>
                <div className="grid grid-cols-2 gap-4">
                    {wisata.facilities.map(facility => (
                        <div key={facility} className="flex items-center gap-3 text-sm text-foreground/80">
                            <div className="p-2 rounded-md bg-muted text-jeneponto-emerald">
                                {FacilityIconMap[facility] || <Coffee className="w-5 h-5" />}
                            </div>
                            <span className="leading-tight">{facility}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
