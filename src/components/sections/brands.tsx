"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/ui/fade-in";

const BRANDS = [
    {
        name: "Canvas Boutique Hotel",
        location: "Puerto Princesa, Palawan",
        image: "/images/brands/canvas-1.png",
        link: "https://canvasboutiquehotel.com/?utm_source=sbh-website",
        color: "bg-blue-500",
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
        <section className="relative w-full overflow-hidden bg-gray-50 py-12 sm:py-16 lg:py-24" id="brands">
            <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:gap-10 lg:gap-12">
                    {BRANDS.map((brand, index) => (
                        <FadeIn 
                            key={brand.name} 
                            delay={index * 0.2} 
                            className={cn(
                                "group relative flex flex-col items-center text-center h-full",
                                // Staggered layout effect for desktop
                                index === 1 ? "lg:mt-12" : ""
                            )}
                        >
                            <Link href={brand.link} target="_blank" className="relative block w-full max-w-md mx-auto overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <div className="relative aspect-[4/5] w-full">
                                    <Image
                                        src={brand.image}
                                        alt={brand.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    />
                                </div>
                            </Link>

                            <div className="mt-6 sm:mt-8 flex flex-col items-center">
                                {/* Decorative Tear */}
                                <div className="relative mb-3 sm:mb-4 h-6 w-48 sm:w-64 opacity-80">
                                    <Image
                                        src="/images/PAPER-TEAR-2.png"
                                        alt="Decorative tear"
                                        fill
                                        className="object-contain"
                                    />
                                </div>

                                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
                                    <Link href={brand.link} target="_blank" className="hover:text-primary transition-colors">
                                        {brand.name}
                                    </Link>
                                </h3>
                                <p className="mt-1 text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-widest">
                                    {brand.location}
                                </p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
            {/* Decorative Plane Trace Bottom */}
            <div className="absolute bottom-0 right-0 z-0 h-48 sm:h-64 w-full max-w-xs sm:max-w-md opacity-10 pointer-events-none">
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