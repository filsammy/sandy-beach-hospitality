'use client';

import React from 'react';
import Image from 'next/image';
import { PLANE_TRACE } from '@/lib/constants';

// Placeholder image until we choose a specific one. 
// Using one of the uploaded images or a generic one would be better effectively.
const ABOUT_IMAGE = "/images/strand-1.png"; // Temporarily using strand-1 or I can use a placeholder if needed.

export const AboutSection: React.FC = () => {
    return (
        <section id="about-us" className="py-24 px-6 relative overflow-hidden bg-sand-50">
            {/* Plane Trace Decoration - Positioning adjusted for new layout */}
            <div className="absolute top-0 right-0 w-1/2 max-w-2xl z-0 pointer-events-none opacity-40 mix-blend-multiply">
                {/* Re-using the plane trace or similar decoration if valid, otherwise just keeping the cleaner look */}
                <img src={PLANE_TRACE} alt="" className="w-full h-auto" />
            </div>

            <div className="container mx-auto max-w-[1140px] relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Text Column (Left) */}
                    <div className="text-left">
                        <span className="text-ocean-600 font-bold tracking-widest uppercase text-sm mb-4 block">About Us</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-8 leading-tight">
                            Hey There <br />
                            <span className="text-ocean-500 italic">Wanderers!</span>
                        </h2>
                        <div className="text-lg text-slate-600 leading-relaxed font-medium space-y-6">
                            <p>
                                We’re your go-to-hospitality crew based right here in the Philippines. Each of our concepts are unique. We want them to be as awesome as the beach itself—earthy, delightful, and one-of-a-kind. Picture interesting spaces, epic experiences, and our signature warm hospitality welcoming you in.
                            </p>
                            <p>
                                We’re all about adding some flavor to the cultural convo of our island homes, and inspiring you to dive deeper – into yourself, into connecting with fellow travelers, the local community, and the environment. We created these spaces with you in mind, hoping you’ll feel right at home with us.
                            </p>
                            <p className="text-ocean-700 font-bold">
                                So come on in, kick back, and make yourself at home. We’ve got your beachy paradise waiting for you!
                            </p>
                        </div>
                    </div>

                    {/* Image Column (Right) */}
                    <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-all duration-500">
                        {/* Using a placeholder image for now, ideally this should be a collage or a specific about image */}
                        <Image
                            src={ABOUT_IMAGE}
                            alt="About Sandy Beach Hospitality"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
