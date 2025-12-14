"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

// Using extracted images for events. The original site uses a Lightbox for some, 
// here we will just display them grid-style for simplicity in this iteration.
const EVENTS = [
    {
        image: "/images/events/EVENTS-02.webp",
        alt: "Event 2",
        colSpan: "col-span-1 sm:col-span-2 lg:col-span-1", // Responsive spanning if needed
    },
    {
        image: "/images/events/EVENTS-03.webp",
        alt: "Event 3",
        colSpan: "col-span-1 sm:col-span-2 lg:col-span-1",
    },
    // Reusing Event 2 as per original HTML structure which repeats it or similar
    {
        image: "/images/events/EVENTS-02.webp",
        alt: "Event 2 Repeat",
        colSpan: "col-span-1 sm:col-span-2 lg:col-span-1",
    },
];

export function Events() {
    return (
        <section className="relative w-full overflow-hidden bg-gray-50 py-16 sm:py-24" id="events">
            <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
                        Events
                    </h2>
                </div>

                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {EVENTS.map((event, index) => (
                        <div
                            key={index}
                            className={cn("relative aspect-video w-full overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow bg-gray-200", event.colSpan)}
                        >
                            <Image
                                src={event.image}
                                alt={event.alt}
                                fill
                                className="object-cover"
                            />
                        </div>
                    ))}
                </div>
            </div>
            {/* Decorative Plane Trace */}
            <div className="absolute top-1/2 left-0 z-0 h-48 w-48 opacity-10 -translate-y-1/2 pointer-events-none hidden md:block">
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
