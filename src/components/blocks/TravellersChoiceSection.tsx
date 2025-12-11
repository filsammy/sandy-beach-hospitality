import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export const TravellersChoiceSection: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-sand-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-[40px] font-serif font-black text-slate-900">Traveller&apos;s Choice</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 max-w-6xl mx-auto">
                    {/* Spin 2025 */}
                    <div className="flex flex-col items-center">
                        <Link href="https://www.tripadvisor.com/Hotel_Review-g294256-d8434211-Reviews-Spin_Designer_Hostel-El_Nido_Palawan_Island_Palawan_Province_Mimaropa.html" target="_blank" className="relative w-[140px] md:w-[160px] aspect-[0.85] mb-6 hover:scale-105 transition-transform duration-300">
                            <Image
                                src="/images/2025.webp"
                                alt="Traveller's Choice 2025"
                                fill
                                className="object-contain"
                            />
                        </Link>
                        <h3 className="text-lg md:text-xl font-serif font-bold text-slate-900 text-center leading-tight">
                            <Link href="https://www.tripadvisor.com/Hotel_Review-g294256-d8434211-Reviews-Spin_Designer_Hostel-El_Nido_Palawan_Island_Palawan_Province_Mimaropa.html" target="_blank" className="hover:text-ocean-600 transition-colors">
                                Spin Designer Hostel
                            </Link>
                        </h3>
                    </div>

                    {/* Spin 2024 */}
                    <div className="flex flex-col items-center">
                        <Link href="https://www.tripadvisor.com/Hotel_Review-g294256-d8434211-Reviews-Spin_Designer_Hostel-El_Nido_Palawan_Island_Palawan_Province_Mimaropa.html" target="_blank" className="relative w-[140px] md:w-[160px] aspect-[0.85] mb-6 hover:scale-105 transition-transform duration-300">
                            <Image
                                src="/images/2024.webp"
                                alt="Traveller's Choice 2024"
                                fill
                                className="object-contain"
                            />
                        </Link>
                        <h3 className="text-lg md:text-xl font-serif font-bold text-slate-900 text-center leading-tight">
                            <Link href="https://www.tripadvisor.com/Hotel_Review-g294256-d8434211-Reviews-Spin_Designer_Hostel-El_Nido_Palawan_Island_Palawan_Province_Mimaropa.html" target="_blank" className="hover:text-ocean-600 transition-colors">
                                Spin Designer Hostel
                            </Link>
                        </h3>
                    </div>

                    {/* Canvas 2024 */}
                    <div className="flex flex-col items-center">
                        <Link href="https://www.tripadvisor.com/Hotel_Review-g294257-d8778352-Reviews-Canvas_Boutique_Hotel-Puerto_Princesa_Palawan_Island_Palawan_Province_Mimaropa.html" target="_blank" className="relative w-[140px] md:w-[160px] aspect-[0.85] mb-6 hover:scale-105 transition-transform duration-300">
                            <Image
                                src="/images/2024.webp"
                                alt="Traveller's Choice 2024"
                                fill
                                className="object-contain"
                            />
                        </Link>
                        <h3 className="text-lg md:text-xl font-serif font-bold text-slate-900 text-center leading-tight">
                            <Link href="https://www.tripadvisor.com/Hotel_Review-g294257-d8778352-Reviews-Canvas_Boutique_Hotel-Puerto_Princesa_Palawan_Island_Palawan_Province_Mimaropa.html" target="_blank" className="hover:text-ocean-600 transition-colors">
                                Canvas Boutique Hotel
                            </Link>
                        </h3>
                    </div>

                    {/* Strand 2024 */}
                    <div className="flex flex-col items-center">
                        <Link href="https://www.tripadvisor.com/Hotel_Review-g25412148-d652499-Reviews-The_Strand_Boutique_Resort-Balabag_Boracay_Malay_Aklan_Province_Panay_Island_Visayas.html" target="_blank" className="relative w-[140px] md:w-[160px] aspect-[0.85] mb-6 hover:scale-105 transition-transform duration-300">
                            <Image
                                src="/images/2024.webp"
                                alt="Traveller's Choice 2024"
                                fill
                                className="object-contain"
                            />
                        </Link>
                        <h3 className="text-lg md:text-xl font-serif font-bold text-slate-900 text-center leading-tight">
                            <Link href="https://www.tripadvisor.com/Hotel_Review-g25412148-d652499-Reviews-The_Strand_Boutique_Resort-Balabag_Boracay_Malay_Aklan_Province_Panay_Island_Visayas.html" target="_blank" className="hover:text-ocean-600 transition-colors">
                                The Strand Boutique Resort
                            </Link>
                        </h3>
                    </div>
                </div>
            </div>
        </section>
    );
};
