"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/ui/fade-in";

const EAT_DRINK = [
    {
        name: "Bar 147",
        image: "/images/eat-drink/bar-147.png",
        link: "https://www.instagram.com/bar147ph/",
        description: "Puerto Princesa's premier speakeasy bar.",
    },
    {
        name: "Painted Table",
        image: "/images/eat-drink/painted-table.png",
        link: "https://www.instagram.com/paintedtablebycanvas/",
        description: "A culinary journey of flavors.",
    },
    {
        name: "Mahogany Lounge",
        image: "/images/brands/strand-1.png", // Fallback to brand image as specific lounge image is missing
        link: "https://www.instagram.com/strandmahogany/",
        description: "Relaxing ambiance with exquisite drinks.",
    },
];

export function EatDrink() {
    return (
        <section className="relative w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-24" id="eat-drink">
            {/* Decorative Tear Top */}
            <div className="absolute top-0 left-0 z-10 w-full h-8 sm:h-12 lg:h-24 -mt-1">
                <Image
                    src="/images/PAPER-TEAR-2.png"
                    alt="Decorative tear"
                    fill
                    className="object-cover object-bottom rotate-180"
                />
            </div>

            <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <div className="mb-8 sm:mb-12 text-center">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-gray-900">
                            Eat and Drink
                        </h2>
                    </div>
                </FadeIn>

                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-3">
                    {EAT_DRINK.map((item, index) => (
                        <FadeIn key={item.name} delay={index * 0.2}>
                            <div
                                className={cn(
                                    "group relative flex flex-col items-center text-center",
                                )}
                            >
                                <Link href={item.link} target="_blank" className="relative block w-full max-w-sm mx-auto overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                                    <div className="relative aspect-[4/5] w-full">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        />
                                    </div>
                                </Link>

                                <div className="mt-4 sm:mt-6 flex flex-col items-center">
                                    <div className="relative mb-2 sm:mb-3 h-4 sm:h-6 w-40 sm:w-48 opacity-70">
                                        <Image
                                            src="/images/PAPER-TEAR-2.png"
                                            alt="Decorative tear"
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                                        <Link href={item.link} target="_blank" className="hover:text-primary transition-colors">
                                            {item.name}
                                        </Link>
                                    </h3>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
            {/* Decorative Plane Trace */}
            <div className="absolute top-1/2 left-0 z-0 h-48 w-48 opacity-5 -translate-y-1/2 pointer-events-none hidden lg:block">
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