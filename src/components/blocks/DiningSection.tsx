import React from 'react';
import Image from 'next/image';
import { DINING, PAPER_TEAR_2, PAPER_TEAR_3 } from '@/lib/constants';

export const DiningSection: React.FC = () => {
    return (
        <section id="eat-and-drink" className="py-24 bg-white relative overflow-hidden">
            {/* Decorative Blobs (Subtle background) */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-sand-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-ocean-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-x-1/3 translate-y-1/3"></div>

            <div className="container mx-auto px-6 max-w-[1140px] relative z-10">

                {/* Header with Paper Tear 3 */}
                <div className="flex flex-col items-center mb-16 md:mb-24">
                    <span className="text-ocean-600 font-bold tracking-widest uppercase text-sm mb-4 block">Experiences</span>
                    <div className="relative w-full max-w-xl h-24 md:h-32 mb-4">
                        <Image
                            src={PAPER_TEAR_3}
                            alt="decoration"
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
                    {DINING.map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center group">
                            <div className="w-full relative aspect-[4/5] mb-8 overflow-hidden rounded-xl shadow-lg">
                                {item.link ? (
                                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="block w-full h-full relative transform group-hover:scale-105 transition-transform duration-700 ease-out">
                                        <Image
                                            src={item.imageUrl}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                                    </a>
                                ) : (
                                    <div className="w-full h-full relative">
                                        <Image
                                            src={item.imageUrl}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Paper Tear Separator */}
                            <div className="relative w-full max-w-[150px] h-8 md:h-10 mb-6 opacity-80">
                                <Image
                                    src={PAPER_TEAR_2}
                                    alt="separator"
                                    fill
                                    className="object-contain"
                                />
                            </div>

                            <h3 className="text-2xl font-serif font-black text-slate-900 mb-4">
                                {item.link ? (
                                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:text-ocean-600 transition-colors">
                                        {item.name}
                                    </a>
                                ) : item.name}
                            </h3>

                            <p className="text-slate-600 text-base leading-relaxed max-w-xs mx-auto">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
