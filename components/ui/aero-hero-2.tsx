import { ArrowUpRight, MapPin, Tag } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface AeroHeroProps {
  name: string;
  category: string;
  location: string;
  backgroundImage: string;
  mapsLink?: string;
}

export default function AeroHero({ name, category, location, backgroundImage, mapsLink }: AeroHeroProps) {
  return (
    <section className="relative flex h-screen w-full items-end justify-center">
      <div
        className="absolute inset-0 h-full bg-cover bg-center"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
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
          <div className="mt-auto space-y-7">
            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <Avatar
                    className="size-12 border-2 border-[#e1fcad] transition-all duration-300 hover:grayscale-0 dark:border-[#e1fcad]"
                    key={i}
                  >
                    <AvatarImage
                      src={`https://images.cnippet.dev/image/upload/v1770400411/a${i + 1}.jpg`}
                    />
                    <AvatarFallback>U{i}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <div className="flex flex-col font-normal text-sm">
                <span className="text-base sm:text-lg text-white">15,000+</span>
                <span className="text-white/80">Pengunjung</span>
              </div>
            </div>
            <div className="flex w-fit gap-6">
              <Button className="group not-disabled:inset-shadow-none mx-auto flex cursor-pointer items-center justify-center gap-0 rounded-full border-none bg-transparent px-0 py-5 font-normal shadow-none hover:bg-transparent [:hover,[data-pressed]]:bg-transparent">
                <span className="rounded-full bg-[#e1fcad] px-6 py-3 text-black duration-500 ease-in-out group-hover:bg-[#122023] group-hover:text-[#e1fcad] group-hover:transition-colors">
                  Jelajahi Sekarang
                </span>
                <div className="relative flex h-fit cursor-pointer items-center overflow-hidden rounded-full bg-[#e1fcad] p-5 text-black duration-500 ease-in-out group-hover:bg-[#122023] group-hover:text-[#e1fcad] group-hover:transition-colors">
                  <ArrowUpRight className="absolute h-5 w-5 -translate-x-1/2 transition-all duration-500 ease-in-out group-hover:translate-x-10" />
                  <ArrowUpRight className="absolute h-5 w-5 -translate-x-10 transition-all duration-500 ease-in-out group-hover:-translate-x-1/2" />
                </div>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
