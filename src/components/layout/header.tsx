"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        // Initial check
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 z-50 w-full transition-all duration-300",
                isScrolled ? "bg-brand-orange shadow-md py-2" : "bg-transparent py-4"
            )}
        >
            <div className="container mx-auto flex items-center justify-center px-4 sm:px-6 lg:px-8 relative">
                {/* Left Navigation */}
                <nav className="hidden md:flex items-center gap-12 lg:gap-16 absolute left-1/2 -translate-x-[360px] lg:-translate-x-[450px]">
                    <Link href="#about-us" className={cn("text-sm font-serif font-bold tracking-widest transition-colors uppercase", isScrolled ? "text-[#1a1a1a] hover:text-white" : "text-white hover:text-brand-orange")}>
                        About Us
                    </Link>
                    <Link href="#eat-drink" className={cn("text-sm font-serif font-bold tracking-widest transition-colors uppercase", isScrolled ? "text-[#1a1a1a] hover:text-white" : "text-white hover:text-brand-orange")}>
                        Eat & Drink
                    </Link>
                    <Link href="#features" className={cn("text-sm font-serif font-bold tracking-widest transition-colors uppercase", isScrolled ? "text-[#1a1a1a] hover:text-white" : "text-white hover:text-brand-orange")}>
                        Features
                    </Link>
                </nav>

                {/* Centered Logo */}
                <div className="flex-shrink-0 z-10">
                    <Link href="/" className={cn("block relative transition-all duration-300", isScrolled ? "h-16 w-48" : "h-20 w-56")}>
                        <Image
                            src="/images/sbh-logo-black-scaled.png"
                            alt="Sandy Beach Hospitality"
                            fill
                            className="object-contain"
                            priority
                        />
                    </Link>
                </div>

                {/* Right Navigation */}
                <nav className="hidden md:flex items-center gap-12 lg:gap-16 absolute right-1/2 translate-x-[360px] lg:translate-x-[450px]">
                    <Link href="#events" className={cn("text-sm font-serif font-bold tracking-widest transition-colors uppercase", isScrolled ? "text-[#1a1a1a] hover:text-white" : "text-white hover:text-brand-orange")}>
                        Events
                    </Link>
                    <Link href="#careers" className={cn("text-sm font-serif font-bold tracking-widest transition-colors uppercase", isScrolled ? "text-[#1a1a1a] hover:text-white" : "text-white hover:text-brand-orange")}>
                        Careers
                    </Link>
                    <Link href="#contact" className={cn("text-sm font-serif font-bold tracking-widest transition-colors uppercase", isScrolled ? "text-[#1a1a1a] hover:text-white" : "text-white hover:text-brand-orange")}>
                        Contact
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
                <div className="md:hidden absolute right-6">
                    <button className={cn("p-2", isScrolled ? "text-[#1a1a1a]" : "text-white")}>
                        <span className="sr-only">Open menu</span>
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
}
