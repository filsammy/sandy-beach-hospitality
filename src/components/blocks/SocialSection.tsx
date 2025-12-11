import React from 'react';
import Image from 'next/image';

export const SocialSection: React.FC = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6 max-w-[1140px]">

                {/* Instagram Section */}
                <div className="mb-20 text-center">
                    <h2 className="text-3xl font-serif font-black text-slate-900 mb-8">
                        Follow us on Instagram <a href="https://www.instagram.com/sandybeachhospitality" target="_blank" rel="noopener noreferrer" className="text-ocean-500 hover:text-ocean-600 transition-colors">@sandybeachhospitality</a>
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="relative aspect-square bg-slate-100 rounded-lg overflow-hidden group cursor-pointer hover:opacity-90 transition-opacity">
                                <Image
                                    src={`https://picsum.photos/400/400?random=${i + 10}`}
                                    alt="Instagram thumbnail"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-white font-bold text-xl">IG</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* TikTok Section */}
                <div className="text-center">
                    <h2 className="text-3xl font-serif font-black text-slate-900 mb-8">
                        Check us out on Tiktok <a href="https://www.tiktok.com/@sbh_ph" target="_blank" rel="noopener noreferrer" className="text-ocean-500 hover:text-ocean-600 transition-colors">@sbh_ph</a>
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="relative aspect-[9/16] bg-slate-900 rounded-xl overflow-hidden group cursor-pointer hover:-translate-y-2 transition-transform duration-300 shadow-md hover:shadow-xl">
                                <Image
                                    src={`https://picsum.photos/300/600?random=${i}`}
                                    alt="TikTok video thumbnail"
                                    fill
                                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[16px] border-l-white border-b-8 border-b-transparent ml-1"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
