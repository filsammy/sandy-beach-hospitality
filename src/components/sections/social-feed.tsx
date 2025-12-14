"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";

// Placeholder for social feed items using downloaded images
const SOCIAL_POSTS = [
    {
        image: "/images/social/tiktok-1.webp",
        link: "https://www.tiktok.com/@sbh_ph",
        alt: "Tiktok post 1",
    },
    {
        image: "/images/social/tiktok-2.webp",
        link: "https://www.tiktok.com/@sbh_ph",
        alt: "Tiktok post 2",
    },
    {
        image: "/images/social/tiktok-3.webp",
        link: "https://www.tiktok.com/@sbh_ph",
        alt: "Tiktok post 3",
    },
    {
        image: "/images/social/tiktok-4.webp",
        link: "https://www.tiktok.com/@sbh_ph",
        alt: "Tiktok post 4",
    },
];

export function SocialFeed() {
    return (
        <section className="w-full bg-gray-50 py-12 sm:py-16 lg:py-24" id="social">
            <div className="container px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <div className="flex flex-col items-center justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end mb-8 sm:mb-12">
                        <div className="text-center lg:text-left">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 font-roca">
                                Check us out on Tiktok
                            </h2>
                            <p className="mt-2 text-base sm:text-lg text-gray-600 font-roboto">..experience our hotels through reels</p>
                        </div>

                        <div className="flex items-center gap-4">
                            <Link href="https://www.tiktok.com/@sbh_ph" target="_blank" className="flex items-center gap-2 rounded-full bg-black px-4 sm:px-6 py-2 sm:py-3 text-white transition-opacity hover:opacity-80 hover-lift">
                                <svg className="h-4 w-4 sm:h-5 sm:w-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" /></svg>
                                <span className="font-semibold text-sm sm:text-base font-roboto">@sbh_ph</span>
                            </Link>
                        </div>
                    </div>
                </FadeIn>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {SOCIAL_POSTS.map((post, index) => (
                        <div key={index} className="w-full h-full">
                            <FadeIn delay={index * 0.1} className="h-full">
                                <Link
                                    href={post.link}
                                    target="_blank"
                                    className="group relative block aspect-[9/16] overflow-hidden rounded-xl bg-gray-200 hover-lift"
                                >
                                    <div className="relative w-full h-full image-overlay">
                                        <Image
                                            src={post.image}
                                            alt={post.alt}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                        />
                                    </div>
                                    <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center">
                                        <svg className="h-8 w-8 sm:h-12 sm:w-12 text-white fill-current opacity-80" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                    </div>
                                </Link>
                            </FadeIn>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}