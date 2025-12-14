"use client";

import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";

export function Careers() {
    return (
        <section className="relative w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-24" id="careers">
            <div className="container px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    <FadeIn>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-gray-900 mb-6 sm:mb-8 font-roca">
                            Careers
                        </h2>
                    </FadeIn>

                    <FadeIn delay={0.2}>
                        <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-gray-700 font-roboto">
                            <p>
                                Are you passionate about the Hospitality Industry?
                            </p>
                            <p>
                                At Sandy Beach Hospitality, we&apos;re excited to grow our team with exceptional talent who are eager to make a difference.
                            </p>
                            <p className="font-semibold">
                                We want to hear from you!
                            </p>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.4}>
                        <div className="mt-8 sm:mt-12">
                            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 break-all font-roca">
                                Email: <Link href="mailto:duran.angelica@sandybeachhospitality.com" className="text-brand-orange hover:underline decoration-2 underline-offset-4">duran.angelica@sandybeachhospitality.com</Link>
                            </h3>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}