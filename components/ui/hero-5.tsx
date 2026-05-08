import * as React from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils'; // Assuming shadcn/ui setup
import { Button } from '@/components/ui/button'; // Assuming shadcn/ui setup
import { Card } from '@/components/ui/card'; // Assuming shadcn/ui setup

// --- Animation Variants ---

const FADE_UP_VARIANTS: Variants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', duration: 0.8 } },
};

const STAGGER_CONTAINER_VARIANTS: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

// --- Prop Types ---

export interface Feature {
    id: string | number;
    title: string;
    imageUrl: string;
    href: string;
}

export interface EthicalHeroProps {
    /**
     * The main title. Can be a string or ReactNode for complex formatting (e.g., line breaks, bolding).
     */
    title: React.ReactNode;
    /**
     * The subtitle text displayed below the main title.
     */
    subtitle: string;
    /**
     * The text label for the call-to-action button.
     */
    ctaLabel?: string;
    /**
     * The URL the call-to-action button links to.
     */
    ctaHref?: string;
    /**
     * An array of feature objects to be displayed as cards.
     */
    features: Feature[];
    /**
     * Optional action rendered at the top right of the feature grid.
     */
    topRightAction?: React.ReactNode;
}

// --- Component ---

export function EthicalHero({
    title,
    subtitle,
    ctaLabel,
    ctaHref,
    features,
    topRightAction,
}: EthicalHeroProps) {
    return (
        <motion.section
            initial="hidden"
            animate="show"
            variants={STAGGER_CONTAINER_VARIANTS}
            className="container mx-auto max-w-7xl px-4 py-16 sm:py-24"
        >
            {/* 1. Hero Text Content */}
            <div className="mx-auto max-w-3xl text-center">
                <motion.h1
                    variants={FADE_UP_VARIANTS}
                    className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-5xl"
                >
                    {title}
                </motion.h1>

                <motion.p
                    variants={FADE_UP_VARIANTS}
                    className="mt-6 text-lg leading-8 text-muted-foreground"
                >
                    {subtitle}
                </motion.p>

                {ctaLabel && ctaHref && (
                    <motion.div variants={FADE_UP_VARIANTS} className="mt-10">
                        <Button size="lg" render={<a href={ctaHref} />}>
                            {ctaLabel}
                        </Button>
                    </motion.div>
                )}
            </div>

            {/* 2. Feature Card Grid Header */}
            {topRightAction && (
                <div className="mt-10 sm:mt-16 flex w-full justify-end px-2">
                    {topRightAction}
                </div>
            )}

            {/* 3. Feature Card Grid */}
            <motion.div
                variants={STAGGER_CONTAINER_VARIANTS}
                className={cn(
                    "grid grid-cols-1 gap-6 md:grid-cols-3",
                    topRightAction ? "mt-4" : "mt-16 sm:mt-24"
                )}
            >
                {features.map((feature) => (
                    <motion.a
                        key={feature.id}
                        href={feature.href}
                        aria-label={feature.title}
                        variants={FADE_UP_VARIANTS}
                        whileHover={{ scale: 1.03 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className="block"
                    >
                        <Card className="group h-full overflow-hidden rounded-xl shadow-sm transition-shadow duration-300 ease-in-out hover:shadow-md p-0 gap-0">
                            {/* Card Image */}
                            <div className="overflow-hidden">
                                <img
                                    src={feature.imageUrl}
                                    alt={feature.title}
                                    className="aspect-square w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                                />
                            </div>

                            {/* Card Content */}
                            <div className="p-6">
                                <div className="flex items-center justify-between">
                                    {/* Changed to span to avoid nested h elements issues if applicable, but h3 is fine */}
                                    <h3 className="font-heading text-lg font-bold text-foreground">
                                        {feature.title}
                                    </h3>
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-jeneponto-emerald/10 transition-colors duration-300 group-hover:bg-jeneponto-emerald/20">
                                        <ArrowRight className="h-5 w-5 text-jeneponto-emerald transition-transform duration-300 group-hover:translate-x-1" />
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </motion.a>
                ))}
            </motion.div>
        </motion.section>
    );
}
