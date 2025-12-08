'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PropertyCard from '@/components/PropertyCard';
import AIConcierge from '@/components/AIConcierge';
import Footer from '@/components/Footer';
import ParallaxSection from '@/components/ParallaxSection';
import { PROPERTIES, DINING, PRESS_FEATURES } from '@/lib/constants';


export default function Home() {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen font-sans text-slate-800 selection:bg-ocean-200 selection:text-ocean-900 relative">
            {/* Paper Texture Overlay - Fixed background "parallax" at 0 speed */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-30 mix-blend-multiply">
                <img
                    src="https://static.vecteezy.com/system/resources/previews/005/178/541/large_2x/crumpled-white-paper-texture-as-a-background-image-paper-for-design-with-copy-space-for-text-or-image-top-view-copy-empty-space-for-text-photo.jpg"
                    alt="Paper Texture"
                    className="w-full h-full object-cover"
                />
            </div>

            <Navbar />

            <main className="relative z-10">
                <Hero />

                {/* About Us */}
                <section id="about-us" className="py-24 px-6 relative overflow-hidden">
                    <div
                        className="absolute top-0 right-0 w-64 h-64 bg-ocean-100 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2 will-change-transform"
                        style={{ transform: `translate(50%, -50%) translateY(${scrollY * -0.1}px)` }}
                    ></div>
                    <div className="container mx-auto max-w-4xl text-center relative z-10">
                        <span className="text-ocean-500 font-bold tracking-widest uppercase text-sm mb-4 block">About Us</span>
                        <h2 className="text-4xl md:text-6xl font-serif font-black text-slate-900 mb-8 leading-tight">
                            Hey There <span className="text-ocean-500 italic">Wanderers&apos;!</span>
                        </h2>
                        <div className="text-xl text-slate-600 leading-relaxed font-medium space-y-6">
                            <p>
                                We’re your go-to-hospitality crew based right here in the Philippines. Each of our concepts are unique. We want them to be as awesome as the beach itself-earthy, delightful, and one-of-a-kind. Picture interesting spaces, epic experiences, and our signature warm hospitality welcoming you in.
                            </p>
                            <p>
                                We’re all about adding some flavor to the cultural convo of our island homes, and inspiring you to dive deeper – into yourself, into connecting with fellow travelers, the local community, and the environment. We created these spaces with you in mind, hoping you’ll feel right at home with us.
                            </p>
                            <p className="text-ocean-600 font-bold">
                                So come on in, kick back, and make yourself at home. We’ve got your beachy paradise waiting for you!
                            </p>
                        </div>
                    </div>
                </section>

                {/* Properties Grid (Traveller's Choice) */}
                <section id="properties" className="py-24 bg-white/80 backdrop-blur-sm rounded-t-[3rem] shadow-inner relative z-10">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-4">Traveller's Choice</h2>
                            <p className="text-slate-500 max-w-xl mx-auto font-medium text-lg">Pick your paradise. Three unique spots. One unforgettable vibe.</p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {PROPERTIES.map((prop) => (
                                <PropertyCard key={prop.id} property={prop} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Eat & Drink with Parallax Blobs */}
                <section id="eat-and-drink" className="py-24 bg-sand-100 overflow-hidden relative">
                    {/* Animated Blobs */}
                    <div
                        className="absolute left-0 top-1/2 w-96 h-96 bg-ocean-200/50 rounded-full blur-3xl -ml-48 will-change-transform"
                        style={{ transform: `translateY(${(scrollY - 2000) * 0.15}px)` }}
                    ></div>
                    <div
                        className="absolute right-0 bottom-0 w-80 h-80 bg-sand-300/50 rounded-full blur-3xl -mr-20 will-change-transform"
                        style={{ transform: `translateY(${(scrollY - 2000) * -0.1}px)` }}
                    ></div>

                    <div className="container mx-auto px-6 relative z-10">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-4">Eat & Drink</h2>
                            <p className="text-slate-500 max-w-xl mx-auto font-medium text-lg">Feast your eyes and your palate.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {DINING.map((item, idx) => (
                                <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
                                    <div className="h-64 overflow-hidden">
                                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    </div>
                                    <div className="p-8">
                                        <h3 className="text-2xl font-serif font-black text-slate-900 mb-2">{item.name}</h3>
                                        <p className="text-sm font-bold text-ocean-600 mb-4 uppercase tracking-wide">{item.location}</p>
                                        <p className="text-slate-600 font-medium">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features (Press) */}
                <section id="features" className="py-24 bg-white">
                    <div className="container mx-auto px-6">
                        <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-12 text-center">Features</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {PRESS_FEATURES.map((feature, idx) => (
                                <div key={idx} className="flex flex-col h-full bg-sand-50 rounded-2xl overflow-hidden hover:-translate-y-1 transition-transform duration-300">
                                    <img src={feature.image} alt={feature.title} className="h-48 object-cover w-full" />
                                    <div className="p-6 flex-1 flex flex-col">
                                        <h4 className="font-bold text-lg leading-tight mb-2 flex-1">{feature.title}</h4>
                                        <p className="text-xs font-bold text-ocean-600 uppercase tracking-wider mt-4">by: {feature.source}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Events - Now with Parallax */}
                <ParallaxSection
                    id="events"
                    backgroundImage="https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/EVENTS-02-1024x576.webp"
                    className="py-24"
                    overlayClassName="bg-ocean-900/90"
                >
                    <div className="container mx-auto px-6 text-white">
                        <h2 className="text-4xl md:text-5xl font-serif font-black mb-12 text-center drop-shadow-lg">Events</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl transform transition-transform hover:scale-[1.02]">
                                <img src="https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/EVENTS-02-1024x576.webp" alt="Event 1" className="w-full h-full object-cover" />
                            </div>
                            <div className="rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl transform transition-transform hover:scale-[1.02]">
                                <img src="https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/EVENTS-03-1024x576.webp" alt="Event 2" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </ParallaxSection>

                {/* Careers */}
                <section id="careers" className="py-24 bg-sand-100">
                    <div className="container mx-auto px-6 max-w-4xl text-center">
                        <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-8">Careers</h2>
                        <p className="text-xl font-medium text-slate-600 mb-8">
                            Are you passionate about the Hospitality Industry? <br />
                            At Sandy Beach Hospitality, we’re excited to grow our team with exceptional talent who are eager to make a difference.
                        </p>
                        <p className="text-2xl font-serif font-bold text-ocean-600 mb-8">We want to hear from you!</p>
                        <a href="mailto:duran.angelica@sandybeachhospitality.com" className="inline-block px-8 py-4 bg-white border-2 border-ocean-200 rounded-full font-bold text-ocean-800 hover:bg-ocean-500 hover:text-white hover:border-ocean-500 transition-all shadow-lg hover:shadow-xl">
                            Email: duran.angelica@sandybeachhospitality.com
                        </a>
                    </div>
                </section>

                {/* Tiktok / Social Teaser */}
                <section className="py-24 bg-white text-center">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl font-serif font-black text-slate-900 mb-4">Check us out on Tiktok <span className="text-ocean-500">@sbh_ph</span></h2>
                        <p className="text-slate-500 font-medium mb-12">..experience our hotels through reels</p>
                        <div className="flex justify-center flex-wrap gap-4">
                            {/* Simulating TikTok Grid */}
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-40 h-72 bg-slate-900 rounded-lg overflow-hidden relative group cursor-pointer hover:-translate-y-2 transition-transform duration-300 shadow-md hover:shadow-xl">
                                    <img src={`https://picsum.photos/300/600?random=${i}`} alt="TikTok video thumbnail" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                                            <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
            <AIConcierge />
        </div>
    );
}
