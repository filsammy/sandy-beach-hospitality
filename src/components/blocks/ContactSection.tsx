'use client';

import React from 'react';
import { Button } from '@/components/ui/button';

export const ContactSection: React.FC = () => {
    return (
        <section id="contact" className="py-24 bg-ocean-900 text-white relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute right-0 top-0 w-96 h-96 bg-sand-100 rounded-full mix-blend-overlay filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute left-0 bottom-0 w-96 h-96 bg-ocean-400 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -translate-x-1/2 translate-y-1/2"></div>
            </div>

            <div className="container mx-auto px-6 max-w-[1140px] relative z-10">
                <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">

                    {/* Contact Info / text */}
                    <div>
                        <span className="text-sand-300 font-bold tracking-widest uppercase text-sm mb-4 block">Get in Touch</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-black mb-6 leading-tight">
                            Let&apos;s Plan Your <br />
                            <span className="text-sand-100 italic">Getaway</span>
                        </h2>
                        <p className="text-white/80 text-lg mb-8 leading-relaxed max-w-md">
                            Have questions or ready to book your stay? We&apos;d love to hear from you. Send us a message and we&apos;ll get back to you shortly.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <span className="font-bold text-sand-200 min-w-[80px]">Email</span>
                                <a href="mailto:hello@sandybeachhospitality.com" className="hover:text-sand-100 transition-colors">hello@sandybeachhospitality.com</a>
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="font-bold text-sand-200 min-w-[80px]">Socials</span>
                                <div className="flex gap-4">
                                    <a href="https://www.instagram.com/sandybeachhospitality" target="_blank" rel="noopener noreferrer" className="hover:text-sand-100 transition-colors">Instagram</a>
                                    <a href="https://www.tiktok.com/@sbh_ph" target="_blank" rel="noopener noreferrer" className="hover:text-sand-100 transition-colors">TikTok</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white/5 backdrop-blur-sm p-8 md:p-10 rounded-2xl border border-white/10 shadow-xl">
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-sand-100 ml-1">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    placeholder="Your Name"
                                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-sand-100 ml-1">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="your@email.com"
                                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-sand-100 ml-1">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    placeholder="How can we help you?"
                                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition-all resize-none"
                                />
                            </div>

                            <Button className="w-full py-6 text-lg bg-sand-100 text-ocean-900 hover:bg-white hover:scale-[1.02] transition-all duration-300 font-bold">
                                Send Message
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};
