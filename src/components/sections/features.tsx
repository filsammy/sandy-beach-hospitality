"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/ui/fade-in";

const FEATURES = [
    {
        title: "The 10 Coolest Co-Working Spaces in the Philippines to Check Out",
        source: "thedigitalnomad.asia",
        image: "/images/features/1.jpg",
        link: "https://www.sandybeachhospitality.com/the-10-coolest-co-working-spaces-in-the-philippines-to-check-out/",
    },
    {
        title: "Looking for a Secluded Private Island Resort in Boracay? This is the Resort you are looking for",
        source: "proudlyfilipino.com",
        image: "/images/features/2.jpg",
        link: "https://www.sandybeachhospitality.com/looking-for-a-secluded-private-island-resort-in-boracay-this-is-the-resort-you-are-looking-for/",
    },
    {
        title: "SPIN Designer Hostel El Nido: Our Best Hostel Experience in Palawan",
        source: "thepoortraveler.net",
        image: "/images/features/3.jpg",
        link: "https://www.sandybeachhospitality.com/spin-designer-hostel-el-nido-our-best-hostel-experience-in-palawan/",
    },
    {
        title: "Member's Benefit: The Strand Boutique Resort",
        source: "digitalnomads.world",
        image: "/images/features/4.jpg",
        link: "https://www.sandybeachhospitality.com/members-benefit-the-strand-boutique-resort/",
    },
];

export function Features() {
    return (
        <section className="relative w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-24" id="features">
            <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <div className="mb-8 sm:mb-12 text-center">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-gray-900 font-roca">
                            Features
                        </h2>
                    </div>
                </FadeIn>

                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {FEATURES.map((feature, index) => (
                        <FadeIn key={index} delay={index * 0.1} className="group flex flex-col h-full">
                            <Link href={feature.link} target="_blank" className="relative block aspect-square w-full overflow-hidden rounded-lg bg-gray-200 hover-lift">
                                <div className="relative w-full h-full image-overlay">
                                    <Image
                                        src={feature.image}
                                        alt={feature.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    />
                                </div>
                            </Link>
                            <div className="mt-3 sm:mt-4 flex-1 flex flex-col justify-between">
                                <div className="flex-1">
                                    <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-tight group-hover:text-brand-orange transition-colors font-roca">
                                        <Link href={feature.link} target="_blank" className="block">
                                            {feature.title}
                                        </Link>
                                    </h3>
                                </div>
                                <p className="mt-2 text-xs sm:text-sm text-gray-500 font-roboto text-left">by: {feature.source}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
            {/* Decorative Plane Trace Bottom Right similar to index.htm */}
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