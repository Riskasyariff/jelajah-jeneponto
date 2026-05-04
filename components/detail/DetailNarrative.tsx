"use client";

import { motion, Variants } from "framer-motion";
import { WisataDetail } from "@/lib/data/wisata";

interface Props {
    wisata: WisataDetail;
}

export function DetailNarrative({ wisata }: Props) {
    const paragraphVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <article className="max-w-prose space-y-16">
            {/* Sejarah & Legenda Section */}
            {wisata.history && wisata.history.length > 0 && (
                <section>
                    <motion.h2
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={paragraphVariants}
                        className="text-3xl font-heading font-bold text-foreground mb-6"
                    >
                        Sejarah & Legenda
                    </motion.h2>
                    <div className="space-y-6">
                        {wisata.history.map((paragraph, idx) => (
                            <motion.p
                                key={`history-${idx}`}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-100px" }}
                                variants={paragraphVariants}
                                className="text-lg text-muted-foreground leading-relaxed"
                            >
                                {paragraph}
                            </motion.p>
                        ))}
                    </div>
                </section>
            )}

            {/* Deskripsi Wisata Section */}
            <section>
                <motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={paragraphVariants}
                    className="text-3xl font-heading font-bold text-foreground mb-6"
                >
                    Pesona Destinasi
                </motion.h2>
                <div className="space-y-6">
                    {wisata.description.map((paragraph, idx) => (
                        <motion.p
                            key={`desc-${idx}`}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={paragraphVariants}
                            className="text-lg text-muted-foreground leading-relaxed"
                        >
                            {paragraph}
                        </motion.p>
                    ))}
                </div>
            </section>
        </article>
    );
}
