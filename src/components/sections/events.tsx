"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { FadeIn } from "@/components/ui/fade-in";

const EVENTS = [
    {
        image: "/images/events/EVENTS-02.webp",
        alt: "Event 2",
        colSpan: "col-span-1",
    },
    {
        image: "/images/events/EVENTS-03.webp",
        alt: "Event 3",
        colSpan: "col-span-1",
    },
    {
        image: "/images/events/EVENTS-02.webp",
        alt: "Event 2 Repeat",
        colSpan: "col-span-1 md:col-span-2 lg:col-span-1",
    },
];

export function Events() {
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    return (
        <section className="relative w-full overflow-hidden bg-gray-50 py-12 sm:py-16 lg:py-24" id="events">
            <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <div className="mb-8 sm:mb-12 text-center">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-gray-900 font-roca">
                            Events
                        </h2>
                    </div>
                </FadeIn>

                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {EVENTS.map((event, i) => (
                        <div key={i} className={cn("h-full w-full", event.colSpan)}>
                            <FadeIn delay={i * 0.2} className="h-full">
                                <button
                                    type="button"
                                    className="relative aspect-video w-full h-full overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow bg-gray-200 cursor-pointer group hover-lift text-left"
                                    onClick={() => {
                                        setIndex(i);
                                        setOpen(true);
                                    }}
                                >
                                    <div className="relative w-full h-full image-overlay">
                                        <Image
                                            src={event.image}
                                            alt={event.alt}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        />
                                    </div>
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                                </button>
                            </FadeIn>
                        </div>
                    ))}
                </div>
            </div>

            <Lightbox
                open={open}
                close={() => setOpen(false)}
                index={index}
                slides={EVENTS.map((e) => ({ src: e.image, alt: e.alt }))}
            />

            {/* Decorative Plane Trace */}
            <div className="absolute top-1/2 left-0 z-0 h-48 w-48 opacity-10 -translate-y-1/2 pointer-events-none hidden lg:block">
                <Image
                    src="/images/plane-trace.png"
                    alt="Decorative plane trace"
                    fill
                    className="object-contain"
                />
            </div>
        </section>
    );
}