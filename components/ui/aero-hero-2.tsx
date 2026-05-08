import { ArrowUpRight, MapPin, Tag } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface AeroHeroProps {
  name: string;
  category: string;
  location: string;
  backgroundImage: string;
  mobileBackgroundImage?: string;
  mapsLink?: string;
}

export default function AeroHero({ name, category, location, backgroundImage, mobileBackgroundImage, mapsLink }: AeroHeroProps) {
  return (
    <section className="relative flex h-screen w-full items-end justify-center">
      {/* Desktop Background */}
      <div
        className="absolute inset-0 h-full bg-cover bg-center hidden md:block"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
      </div>

      {/* Mobile Background (Portrait) */}
      <div
        className="absolute inset-0 h-full bg-cover bg-center block md:hidden"
        style={{
          backgroundImage: `url(${mobileBackgroundImage || backgroundImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
      </div>

      <div className="relative z-10 w-full max-w-7xl px-6 pb-20 text-center text-white md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between text-left gap-8">
          <div className="max-w-3xl space-y-6">
            <h1 className="font-heading font-bold text-5xl text-white tracking-tighter md:text-7xl">
              {name}
            </h1>

            <div className="flex flex-col gap-3 max-w-2xl font-light text-lg text-white/90 md:text-xl">
              {category && (
                <div className="flex items-center gap-2">
                  <Tag className="w-5 h-5 text-[#e1fcad]" />
                  <span>Kategori: {category}</span>
                </div>
              )}
              {location && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#e1fcad]" />
                  <span>{location}</span>
                  {mapsLink && (
                    <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="ml-3 text-sm text-jeneponto-emerald bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-colors flex items-center gap-1">
                      <ArrowUpRight className="w-3.5 h-3.5" /> Buka Peta
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
