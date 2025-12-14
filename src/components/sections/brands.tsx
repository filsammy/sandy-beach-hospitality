"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const BRANDS = [
    {
        name: "Canvas Boutique Hotel",
        location: "Puerto Princesa, Palawan",
        image: "/images/brands/canvas-1.png",
        link: "https://canvasboutiquehotel.com/?utm_source=sbh-website",
        color: "bg-blue-500", // Placeholder/fallback if needed, mostly image based
    },
    {
        name: "The Strand Boutique Resort",
        location: "Station 1, Boracay",
        image: "/images/brands/strand-1.png",
        link: "https://www.strandboracay.com/?utm_source=sbh-website",
        color: "bg-teal-500",
    },
    {
        name: "Spin Designer Hostel",
        location: "El Nido, Palawan",
        image: "/images/brands/spin-1.png",
        link: "https://spinhostel.com/?utm_source=sbh-website",
        color: "bg-orange-500",
    },
];

export function Brands() {
    return (
        <section className="relative w-full overflow-hidden bg-gray-50 py-16 sm:py-24" id="brands">
            <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {BRANDS.map((brand, index) => (
                        <div
                            key={brand.name}
                            className={cn(
                                "group relative flex flex-col items-center text-center",
                                // Staggered layout effect for desktop
                                index === 1 ? "lg:mt-12" : ""
                            )}
                        >
                            <Link href={brand.link} target="_blank" className="relative block w-full overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <div className="relative aspect-[4/5] w-full">
                                    <Image
                                        src={brand.image}
                                        alt={brand.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                            </Link>

                            <div className="mt-8 flex flex-col items-center">
                                {/* Decorative Tear - Reusing the one we have or a specific one if extracted */}
                                <div className="relative mb-4 h-8 w-64 opacity-80">
                                    <Image
                                        src="/images/paper-tear-2.png"
                                        alt="Decorative tear"
                                        fill
                                        className="object-contain"
                                    />
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 lg:text-2xl">
                                    <Link href={brand.link} target="_blank" className="hover:text-primary transition-colors">
                                        {brand.name}
                                    </Link>
                                </h3>
                                <p className="mt-1 text-sm font-medium text-gray-500 uppercase tracking-widest">
                                    {brand.location}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Decorative Plane Trace Bottom */}
            <div className="absolute bottom-0 right-0 z-0 h-64 w-full max-w-2xl opacity-10 pointer-events-none">
                <Image
                    src="/images/plane-trace.png"
                    alt="Decorative plane trace"
                    fill
                    className="object-contain object-right-bottom"
                />
            </div>
        </section>
    );
}
