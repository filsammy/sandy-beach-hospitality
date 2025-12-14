import React from 'react';
import Image from 'next/image';
import { PRESS_FEATURES } from '@/lib/constants';

export const FeaturesSection: React.FC = () => {
    return (
        <section id="features" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-12 text-center">Features</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {PRESS_FEATURES.map((feature, idx) => (
                        <a key={idx} href={feature.url || '#'} className="flex flex-col h-full bg-sand-50 rounded-2xl overflow-hidden hover:-translate-y-1 transition-transform duration-300 group">
                            <div className="h-48 w-full relative">
                                <Image
                                    src={feature.image}
                                    alt={feature.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <h4 className="font-bold text-lg leading-tight mb-2 flex-1 group-hover:text-ocean-600 transition-colors">{feature.title}</h4>
                                <p className="text-xs font-bold text-ocean-600 uppercase tracking-wider mt-4">by: {feature.source}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};
