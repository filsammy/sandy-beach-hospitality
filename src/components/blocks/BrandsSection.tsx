import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PAPER_TEAR_2 } from '@/lib/constants';

const BRANDS = [
    {
        name: "Canvas Boutique Hotel",
        location: "Puerto Princesa, Palawan",
        description: "A space that celebrates culture and creativity.",
        image: "/images/canvas-1.png",
        link: "https://canvasboutiquehotel.com/?utm_source=sbh-website"
    },
    {
        name: "The Strand Boutique Resort",
        location: "Station 1, Boracay",
        description: "Modern tropical comfort in the heart of Boracay.",
        image: "/images/strand-1.png",
        link: "https://www.strandboracay.com/?utm_source=sbh-website"
    },
    {
        name: "Spin Designer Hostel",
        location: "El Nido, Palawan",
        description: "Where travelers meet and stories begin.",
        image: "/images/spin-1.png",
        link: "https://spinhostel.com/?utm_source=sbh-website"
    }
];

export const BrandsSection: React.FC = () => {
    return (
        <section id="brands" className="py-24 bg-white relative z-20">
            <div className="container mx-auto px-6 max-w-[1140px]">
                <div className="text-center mb-16">
                    <span className="text-ocean-600 font-bold tracking-widest uppercase text-sm mb-4 block">Our Properties</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 leading-tight">
                        Distinctly <span className="text-ocean-500 italic">Unique</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
                    {BRANDS.map((brand) => (
                        <div key={brand.name} className="flex flex-col items-center text-center group">
                            {/* Card Image */}
                            <Link href={brand.link} target="_blank" className="w-full mb-6 relative overflow-hidden rounded-xl shadow-lg transform transition-transform duration-500 group-hover:scale-[1.02]">
                                <div className="relative w-full aspect-[4/5]">
                                    <Image
                                        src={brand.image}
                                        alt={brand.name}
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                                </div>
                            </Link>

                            {/* Separator */}
                            <div className="relative w-full max-w-[200px] aspect-[800/202] mb-6 opacity-80">
                                <Image
                                    src={PAPER_TEAR_2}
                                    alt="separator"
                                    fill
                                    className="object-contain"
                                />
                            </div>

                            {/* Content */}
                            <h3 className="text-2xl font-serif font-bold text-slate-900 leading-tight mb-2">
                                <Link href={brand.link} className="hover:text-ocean-600 transition-colors">
                                    {brand.name}
                                </Link>
                            </h3>
                            <p className="text-sm font-sans font-bold text-ocean-500 uppercase tracking-wider mb-4">
                                {brand.location}
                            </p>
                            <p className="text-slate-600 mb-8 max-w-xs mx-auto">
                                {brand.description}
                            </p>

                            {/* Learn More Button */}
                            <Link
                                href={brand.link}
                                target="_blank"
                                className="inline-block px-8 py-3 bg-white border-2 border-slate-900 text-slate-900 font-bold rounded-full text-sm hover:bg-slate-900 hover:text-white transition-all duration-300 shadow-md hover:shadow-xl"
                            >
                                Learn More
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
