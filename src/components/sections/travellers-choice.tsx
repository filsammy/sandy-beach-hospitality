"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/ui/fade-in";

const AWARDS = [
    {
        name: "Spin Designer Hostel",
        year: "2025",
        image: "/images/awards/2025.webp",
        link: "https://www.tripadvisor.com/Hotel_Review-g294256-d8434211-Reviews-Spin_Designer_Hostel-El_Nido_Palawan_Island_Palawan_Province_Mimaropa.html",
    },
    {
        name: "Spin Designer Hostel",
        year: "2024",
        image: "/images/awards/2024.webp",
        link: "https://www.tripadvisor.com/Hotel_Review-g294256-d8434211-Reviews-Spin_Designer_Hostel-El_Nido_Palawan_Island_Palawan_Province_Mimaropa.html",
    },
    {
        name: "Canvas Boutique Hotel",
        year: "2024",
        image: "/images/awards/2024.webp",
        link: "https://www.tripadvisor.com/Hotel_Review-g294257-d8778352-Reviews-Canvas_Boutique_Hotel-Puerto_Princesa_Palawan_Island_Palawan_Province_Mimaropa.html",
    },
    {
        name: "The Strand Boutique Resort",
        year: "2024",
        image: "/images/awards/2024.webp",
        link: "https://www.tripadvisor.com/Hotel_Review-g25412148-d652499-Reviews-The_Strand_Boutique_Resort-Balabag_Boracay_Malay_Aklan_Province_Panay_Island_Visayas.html",
    },
];

export function TravellersChoice() {
    return (
        <section className="relative w-full overflow-hidden bg-gray-50 py-12 sm:py-16 lg:py-24">
            <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <div className="mb-8 sm:mb-12 text-center">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-gray-900 font-roca">
                            Traveller&apos;s Choice
                        </h2>
                    </div>
                </FadeIn>

                <div className="mx-auto grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:grid-cols-4">
                    {AWARDS.map((award, index) => (
                        <div key={`${award.name}-${index}`} className="w-full h-full flex flex-col items-center">
                            <FadeIn delay={index * 0.1} className="flex flex-col items-center w-full">
                                <Link href={award.link} target="_blank" className="relative block w-full aspect-[255/300] max-w-[140px] sm:max-w-[180px] md:max-w-[200px] overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 hover-lift">
                                    <Image
                                        src={award.image}
                                        alt={`${award.name} Traveller's Choice Award ${award.year}`}
                                        fill
                                        className="object-contain"
                                        sizes="(max-width: 768px) 40vw, (max-width: 1024px) 20vw, 15vw"
                                    />
                                </Link>
                                <h3 className="mt-2 sm:mt-4 text-center text-xs sm:text-sm font-semibold text-gray-700 font-roboto">
                                    <Link href={award.link} target="_blank" className="hover:text-brand-orange transition-colors">
                                        {award.name}
                                    </Link>
                                </h3>
                            </FadeIn>
                        </div>
                    ))}
                </div>
            </div>

            {/* Decorative Plane Trace */}
            <div className="absolute top-1/2 right-0 z-0 h-48 w-48 opacity-10 -translate-y-1/2 pointer-events-none hidden lg:block">
                <Image
                    src="/images/plane-trace.png"
                    alt="Decorative plane trace"
                    fill
                    className="object-contain rotate-90"
                />
            </div>
        </section>
    );
}