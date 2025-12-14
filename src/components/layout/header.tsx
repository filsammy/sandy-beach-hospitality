"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        // Initial check
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    const navLinks = [
        { name: 'About Us', href: '#about-us' },
        { name: 'Eat & Drink', href: '#eat-drink' },
        { name: 'Features', href: '#features' },
        { name: 'Events', href: '#events' },
        { name: 'Careers', href: '#careers' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 z-50 w-full transition-all duration-300",
                isScrolled || isMobileMenuOpen ? "bg-brand-orange shadow-md py-2" : "bg-transparent py-4"
            )}
        >
            <div className="container mx-auto flex items-center justify-center px-4 sm:px-6 lg:px-8 relative">
                {/* Desktop Navigation - Left */}
                <nav className="hidden md:flex items-center gap-12 lg:gap-16 absolute left-1/2 -translate-x-[360px] lg:-translate-x-[450px]">
                    {navLinks.slice(0, 3).map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-serif font-bold tracking-widest transition-colors uppercase",
                                isScrolled ? "text-[#1a1a1a] hover:text-white" : "text-white hover:text-brand-orange"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Centered Logo */}
                <div className="flex-shrink-0 z-10">
                    <Link href="/" className={cn("block relative transition-all duration-300", isScrolled || isMobileMenuOpen ? "h-16 w-48" : "h-20 w-56")} onClick={() => setIsMobileMenuOpen(false)}>
                        <Image
                            src="/images/sbh-logo-black-scaled.png"
                            alt="Sandy Beach Hospitality"
                            fill
                            className="object-contain"
                            priority
                        />
                    </Link>
                </div>

                {/* Desktop Navigation - Right */}
                <nav className="hidden md:flex items-center gap-12 lg:gap-16 absolute right-1/2 translate-x-[360px] lg:translate-x-[450px]">
                    {navLinks.slice(3).map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-serif font-bold tracking-widest transition-colors uppercase",
                                isScrolled ? "text-[#1a1a1a] hover:text-white" : "text-white hover:text-brand-orange"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <div className="md:hidden absolute right-6 z-20">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className={cn("p-2 transition-colors", isScrolled || isMobileMenuOpen ? "text-[#1a1a1a]" : "text-white")}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <X className="h-8 w-8" />
                        ) : (
                            <Menu className="h-8 w-8" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={cn(
                    "fixed inset-0 z-0 bg-brand-orange pt-24 px-6 transition-transform duration-300 ease-in-out md:hidden",
                    isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <nav className="flex flex-col items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-2xl font-serif font-bold tracking-widest text-[#1a1a1a] hover:text-white transition-colors uppercase"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}