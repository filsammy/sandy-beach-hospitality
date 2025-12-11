import React from 'react';
import Image from 'next/image';
import { PLANE_TRACE } from '@/lib/constants';

export const EventsSection: React.FC = () => {
    return (
        <section id="events" className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-6 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-12">Events</h2>
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
                    <div className="transform hover:scale-[1.01] transition-transform duration-300">
                        <div className="relative aspect-video rounded-xl overflow-hidden shadow-md">
                            <Image
                                src="/images/EVENTS-02-1024x576.webp"
                                alt="Events Gallery 1"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                    <div className="transform hover:scale-[1.01] transition-transform duration-300">
                        <div className="relative aspect-video rounded-xl overflow-hidden shadow-md">
                            <Image
                                src="/images/EVENTS-03.webp"
                                alt="Events Gallery 2"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative Plane Trace */}
            <div className="hidden md:block absolute bottom-0 right-0 w-[500px] h-[300px] select-none pointer-events-none translate-y-1/4 translate-x-1/4 z-0">
                <Image
                    src={PLANE_TRACE}
                    alt="decoration"
                    fill
                    className="object-contain opacity-60 mix-blend-multiply"
                />
            </div>
        </section>
    );
};
