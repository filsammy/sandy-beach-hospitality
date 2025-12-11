module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/app/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
```javascript
import React from 'react';
import Hero from '@/components/Hero';
import PropertyCard from '@/components/PropertyCard';
import ParallaxSection from '@/components/ParallaxSection';
import { PROPERTIES } from '@/lib/constants';
import { AboutSection } from '@/components/blocks/AboutSection';
import { DiningSection } from '@/components/blocks/DiningSection';
import { FeaturesSection } from '@/components/blocks/FeaturesSection';
import { CareersSection } from '@/components/blocks/CareersSection';
import { SocialSection } from '@/components/blocks/SocialSection';
import Image from 'next/image';

export default function Home() {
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

            <main className="relative z-10">
                <Hero />

                {/* Client Component handling its own scroll */}
                <AboutSection />

                {/* Properties Grid (Traveller's Choice) - Server Component */}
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

                {/* Client Component handling its own scroll */}
                <DiningSection />

                {/* Static Server Component */}
                <FeaturesSection />

                {/* Client Component handling its own parallax */}
                <ParallaxSection
                    id="events"
                    backgroundImage="https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/EVENTS-02-1024x576.webp"
                    className="py-24"
                    overlayClassName="bg-ocean-900/90"
                >
                    <div className="container mx-auto px-6 text-white">
                        <h2 className="text-4xl md:text-5xl font-serif font-black mb-12 text-center drop-shadow-lg">Events</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl transform transition-transform hover:scale-[1.02] relative h-64 md:h-96">
                                <Image
                                    src="https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/EVENTS-02-1024x576.webp"
                                    alt="Event 1"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl transform transition-transform hover:scale-[1.02] relative h-64 md:h-96">
                                <Image
                                    src="https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/EVENTS-03-1024x576.webp"
                                    alt="Event 2"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </ParallaxSection>

                {/* Static Server Component */}
                <CareersSection />

                {/* Static Server Component */}
                <SocialSection />

            </main>
        </div>
    );
}
```;
}),
"[project]/src/app/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e35dfc2a._.js.map