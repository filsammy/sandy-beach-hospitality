"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const HERO_IMAGES = [
    "/images/hero/hero-1.jpg",
    "/images/hero/hero-2.jpg",
    "/images/hero/hero-3.jpg",
    "/images/hero/hero-4.jpg",
    "/images/hero/hero-5.png",
];

export function Hero() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative h-screen w-full overflow-hidden bg-black text-white" id="home">
            {/* Background Slideshow */}
            <div className="absolute inset-0 z-0">
                {HERO_IMAGES.map((src, index) => (
                    <div
                        key={src}
                        className={cn(
                            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
                            index === currentImageIndex ? "opacity-100" : "opacity-0"
                        )}
                    >
                        <Image
                            src={src}
                            alt={`Hero Background ${index + 1}`}
                            fill
                            className="object-cover opacity-60 sm:opacity-70"
                            priority={index === 0}
                            sizes="100vw"
                        />
                    </div>
                ))}
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full max-w-7xl mx-auto text-center"
                >
                    <h1 className="hero-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight sm:leading-tight md:leading-tight font-roca">
                        Experience and Comfort
                        <span className="hero-subtitle block text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mt-2 sm:mt-3 md:mt-4 text-primary-foreground/90">Redefined: Crafted Just for You</span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="w-full max-w-2xl mx-auto text-center mt-4 sm:mt-6"
                >
                    <p className="text-base sm:text-lg md:text-xl text-gray-200 px-2 sm:px-0 font-roboto">
                        Your home away from home in the heart of the Philippines.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}