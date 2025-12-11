'use client';

import React from 'react';
import Image from 'next/image';

const COLLAGE_IMAGES = [
    '/images/1.jpg',
    '/images/2.jpg',
    '/images/3.jpg',
    '/images/4.jpg',
    '/images/Spin-Models-9010-scaled.jpg',
    '/images/CBH-4391-scaled.jpg',
];

export const CollageSection: React.FC = () => {
    return (
        <section id="gallery" className="py-24 bg-sand-50">
            <div className="container mx-auto px-6 max-w-[1140px]">
                <div className="text-center mb-16">
                    <span className="text-ocean-600 font-bold tracking-widest uppercase text-sm mb-4 block">Gallery</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 leading-tight">
                        Moments in <span className="text-ocean-500 italic">Paradise</span>
                    </h2>
                </div>

                {/* Mobile Stacked / Desktop Masonry-ish Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                    {/* Column 1 */}
                    <div className="flex flex-col gap-4 md:gap-8">
                        <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-lg hover:opacity-90 transition-opacity">
                            <Image src={COLLAGE_IMAGES[0]} alt="Gallery 1" fill className="object-cover" />
                        </div>
                        <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg hover:opacity-90 transition-opacity">
                            <Image src={COLLAGE_IMAGES[1]} alt="Gallery 2" fill className="object-cover" />
                        </div>
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col gap-4 md:gap-8">
                        <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg hover:opacity-90 transition-opacity">
                            <Image src={COLLAGE_IMAGES[4]} alt="Gallery 5" fill className="object-cover" />
                        </div>
                        <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-lg hover:opacity-90 transition-opacity">
                            <Image src={COLLAGE_IMAGES[2]} alt="Gallery 3" fill className="object-cover" />
                        </div>
                    </div>

                    {/* Column 3 (Hidden on mobile/tablet if needed, or shown) -> Desktop only usually for 3 cols */}
                    <div className="flex-col gap-4 md:gap-8 hidden lg:flex">
                        <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-lg hover:opacity-90 transition-opacity">
                            <Image src={COLLAGE_IMAGES[3]} alt="Gallery 4" fill className="object-cover" />
                        </div>
                        <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg hover:opacity-90 transition-opacity">
                            <Image src={COLLAGE_IMAGES[5]} alt="Gallery 6" fill className="object-cover" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
