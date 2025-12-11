import React from 'react';
import Hero from '@/components/Hero';
import { AboutSection } from '@/components/blocks/AboutSection';
import { BrandsSection } from '@/components/blocks/BrandsSection';
import { DiningSection } from '@/components/blocks/DiningSection';
import { CollageSection } from '@/components/blocks/CollageSection';
import { SocialSection } from '@/components/blocks/SocialSection';
import { ContactSection } from '@/components/blocks/ContactSection';

export default function Home() {
    return (
        <div className="min-h-screen font-sans text-slate-800 selection:bg-ocean-200 selection:text-ocean-900 relative">
            <main className="relative z-10 bg-white">
                <Hero />

                <AboutSection />

                <BrandsSection />

                {/* Experiences Section */}
                <DiningSection />

                <CollageSection />

                <SocialSection />

                <ContactSection />
            </main>
        </div>
    );
}
