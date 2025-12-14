import React from 'react';
import Hero from '@/components/Hero';
import { AboutSection } from '@/components/blocks/AboutSection';
import { BrandsSection } from '@/components/blocks/BrandsSection';
import { DiningSection } from '@/components/blocks/DiningSection';
import { FeaturesSection } from '@/components/blocks/FeaturesSection';
import { EventsSection } from '@/components/blocks/EventsSection';
import { CareersSection } from '@/components/blocks/CareersSection';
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

                <FeaturesSection />

                <EventsSection />

                <CareersSection />

                <ContactSection />
            </main>
        </div>
    );
}
