"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";

export function AboutUs() {
    return (
        <section className="relative w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-24" id="about-us">
            {/* Decorative Plane Trace */}
            <div className="absolute left-0 top-0 z-0 h-32 w-32 sm:h-48 sm:w-48 opacity-20">
                <Image
                    src="/images/plane-trace.png"
                    alt="Decorative plane trace"
                    fill
                    className="object-contain"
                    aria-hidden="true"
                />
            </div>

            <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
                    {/* Header */}
                    <div className="flex-1 text-center lg:text-left">
                        <FadeIn direction="right">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-gray-900 font-roca">
                                About Us
                            </h2>
                        </FadeIn>
                    </div>

                    {/* Content */}
                    <div className="flex-1 text-center lg:text-left">
                        <FadeIn direction="left" delay={0.2}>
                            <p className="text-base sm:text-lg leading-relaxed text-gray-700 font-roboto">
                                We&apos;re your go-to-hospitality crew based right here in the Philippines.
                                Each of our concepts are unique. We want them to be as awesome as the
                                beach itself—earthy, delightful, and one-of-a-kind. Picture
                                interesting spaces, epic experiences, and our signature warm
                                hospitality welcoming you in.
                            </p>
                        </FadeIn>
                    </div>
                </div>
            </div>
        </section>
    );
}