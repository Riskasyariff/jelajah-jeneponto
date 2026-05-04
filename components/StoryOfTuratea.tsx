"use client";

import { HeroSection } from "@/components/ui/hero-section-2";

export default function StoryOfTuratea() {
    return (
        <div id="sejarah" className="bg-jeneponto-deep-green w-full">
            <HeroSection
                className="bg-transparent text-white"
                slogan="Kisah Bersejarah"
                title={
                    <>
                        Turatea: Akar Budaya <span className="text-jeneponto-gold">Jeneponto</span>
                    </>
                }
                subtitle={
                    <div className="space-y-4 text-white/80 text-base md:text-lg leading-relaxed">
                        <p>
                            Jeneponto, yang dikenal sebagai &ldquo;Butta Turatea&rdquo; atau Tanah
                            Turatea, menyimpan warisan sejarah yang kaya sejak era Kerajaan
                            Binamu. Terletak di pesisir selatan Sulawesi Selatan, daerah ini
                            telah menjadi pusat peradaban Makassar selama berabad-abad.
                        </p>
                        <p>
                            Masyarakat Turatea dikenal dengan semangat &ldquo;Sipakatau&rdquo; —
                            saling menghargai sesama manusia. Nilai-nilai luhur ini masih
                            terpelihara dalam setiap aspek kehidupan, dari upacara adat
                            hingga tradisi kuda yang legendaris.
                        </p>
                        <p>
                            Kerajaan Binamu, salah satu kerajaan terbesar di wilayah ini,
                            meninggalkan jejak budaya yang masih hidup hingga hari ini.
                            Arsitektur rumah tradisional, tenun ikat, dan festival budaya
                            menjadi penghubung masa lalu dan masa kini.
                        </p>

                        {/* Preserved Stats block embedded inside subtitle */}
                        <div className="grid grid-cols-3 gap-6 !mt-10 pt-8 border-t border-white/10">
                            {[
                                { value: "11", label: "Kecamatan" },
                                { value: "82", label: "Desa" },
                                { value: "400K+", label: "Penduduk" },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-2xl md:text-3xl font-bold font-heading text-jeneponto-emerald">
                                        {stat.value}
                                    </p>
                                    <p className="text-sm text-white/60 mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                }
                backgroundImage="/img/story-turatea.jpeg"
            />
        </div>
    );
}
