"use client";

import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";

export function Careers() {
    return (
        <section className="relative w-full overflow-hidden bg-white py-16 sm:py-24" id="careers">
            <div className="container px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    <FadeIn>
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl mb-8">
                            Careers
                        </h2>
                    </FadeIn>

                    <FadeIn delay={0.2}>
                        <div className="space-y-6 text-lg text-gray-700">
                            <p>
                                Are you passionate about the Hospitality Industry?
                            </p>
                            <p>
                                At Sandy Beach Hospitality, we’re excited to grow our team with exceptional talent who are eager to make a difference.
                            </p>
                            <p className="font-semibold">
                                We want to hear from you!
                            </p>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.4}>
                        <div className="mt-12">
                            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                                Email: <Link href="mailto:duran.angelica@sandybeachhospitality.com" className="text-primary hover:underline decoration-2 underline-offset-4">duran.angelica@sandybeachhospitality.com</Link>
                            </h3>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}