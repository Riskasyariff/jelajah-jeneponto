"use client";

import { useState } from "react";
import { WisataDetail } from "@/lib/data/wisata";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Star, UploadCloud, Loader2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const formSchema = z.object({
    name: z.string().min(2, { message: "Nama harus minimal 2 karakter." }),
    review: z.string().min(10, { message: "Ulasan terlalu pendek." }),
    rating: z.number().min(1).max(5)
});

export function CommunitySection({ wisata }: { wisata: WisataDetail }) {
    const [ratingHover, setRatingHover] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [mockPreview, setMockPreview] = useState<string | null>(null);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            review: "",
            rating: 0
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsSubmitting(true);
        // Simulate network delay for posting to Go backend
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setIsSuccess(true);
        form.reset();
    }

    return (
        <section className="space-y-16">
            <div className="flex flex-col gap-4">
                <h2 className="text-3xl font-heading font-bold text-foreground">Suara Traveler</h2>
                <p className="text-muted-foreground">Apa kata mereka yang telah menjelajahi tempat ini?</p>
            </div>

            {/* Testimonials Marquee/Scroll */}
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
                {wisata.testimonials.map((test) => (
                    <Card key={test.id} className="min-w-[300px] md:min-w-[400px] snap-start shrink-0 border-border/50 bg-muted/30 shadow-none">
                        <CardContent className="p-6 flex flex-col gap-4">
                            <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        className={cn("w-4 h-4", star <= test.rating ? "fill-jeneponto-gold text-jeneponto-gold" : "text-muted")}
                                    />
                                ))}
                            </div>
                            <p className="text-foreground/90 font-medium italic">"{test.text}"</p>
                            <div className="pt-4 border-t flex justify-between items-center text-sm text-muted-foreground mt-auto">
                                <span className="font-semibold">{test.author}</span>
                                <span>{test.date}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Submission Form */}
            <div className="bg-muted/50 rounded-2xl p-6 md:p-10 border mt-12 relative overflow-hidden">
                {isSuccess ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center text-center py-16 gap-4"
                    >
                        <div className="w-16 h-16 rounded-full bg-jeneponto-emerald/20 flex items-center justify-center mb-4">
                            <CheckCircle2 className="w-8 h-8 text-jeneponto-emerald" />
                        </div>
                        <h3 className="text-2xl font-bold font-heading">Ulasan Berhasil Terkirim!</h3>
                        <p className="text-muted-foreground max-w-sm">Terima kasih telah membagikan cerita perjalanan Anda di Jeneponto. Ulasan Anda sedang dimoderasi.</p>
                        <button
                            onClick={() => setIsSuccess(false)}
                            className="mt-6 px-6 py-2 bg-background border rounded-md text-sm font-medium hover:bg-muted"
                        >
                            Kirim Ulasan Lain
                        </button>
                    </motion.div>
                ) : (
                    <>
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold font-heading mb-2">Bagikan Pengalaman Anda</h3>
                            <p className="text-sm text-muted-foreground">Bantu traveler lain merencanakan perjalanan mereka ke {wisata.name}.</p>
                        </div>

                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                {/* Rating Input */}
                                <FormField
                                    control={form.control}
                                    name="rating"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Penilaian Anda</FormLabel>
                                            <FormControl>
                                                <div className="flex gap-1" onMouseLeave={() => setRatingHover(0)}>
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <button
                                                            type="button"
                                                            key={star}
                                                            onClick={() => field.onChange(star)}
                                                            onMouseEnter={() => setRatingHover(star)}
                                                            className="p-1 focus:outline-none transition-transform hover:scale-110 active:scale-95"
                                                        >
                                                            <Star className={cn(
                                                                "w-8 h-8 transition-colors duration-200",
                                                                star <= (ratingHover || field.value)
                                                                    ? "fill-jeneponto-gold text-jeneponto-gold"
                                                                    : "text-muted-foreground/30 fill-transparent"
                                                            )} />
                                                        </button>
                                                    ))}
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <div className="grid md:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Nama Lengkap</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Tulis nama Anda" className="bg-background" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    {/* Dropzone Dummy */}
                                    <FormItem>
                                        <FormLabel>Unggah Foto Momen</FormLabel>
                                        <FormControl>
                                            <div
                                                className="border-2 border-dashed border-border rounded-md h-10 w-full flex items-center justify-center bg-background hover:bg-muted/50 cursor-pointer overflow-hidden relative transition-colors"
                                                onClick={() => setMockPreview("https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=100&h=100&fit=crop")}
                                            >
                                                {mockPreview ? (
                                                    <span className="text-xs text-jeneponto-emerald font-medium flex items-center gap-2"><CheckCircle2 className="w-3 h-3" /> IMG_Jeneponto_Trip.jpg</span>
                                                ) : (
                                                    <span className="text-xs text-muted-foreground flex items-center gap-2"><UploadCloud className="w-4 h-4" /> Klik untuk memilih foto</span>
                                                )}
                                            </div>
                                        </FormControl>
                                    </FormItem>
                                </div>

                                <FormField
                                    control={form.control}
                                    name="review"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Cerita Perjalanan</FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    placeholder="Bagaimana kondisi di sana? Apa yang paling menarik?"
                                                    className="min-h-[120px] bg-background resize-y"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full md:w-auto px-8 py-3 bg-jeneponto-emerald hover:bg-jeneponto-emerald/90 text-white font-medium rounded-md transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" /> Sedang Mengirim...
                                        </>
                                    ) : "Kirim Ulasan"}
                                </button>
                            </form>
                        </Form>
                    </>
                )}
            </div>
        </section>
    );
}
