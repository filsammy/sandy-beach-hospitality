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
            // Change to solid orange when scrolled more than 50px
            setIsScrolled(window.scrollY > 50);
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
                isScrolled || isMobileMenuOpen ? "bg-brand-orange shadow-md py-2 sm:py-3" : "bg-transparent py-3 sm:py-4"
            )}
        >
            <div className="container mx-auto px-3 sm:px-6 lg:px-8">
                <div className="hidden lg:flex items-center justify-between">
                    {/* Left Links */}
                    {navLinks.slice(0, 3).map((link) => (
                        <div key={link.name} className="flex-1 flex justify-center">
                            <Link
                                href={link.href}
                                className={cn(
                                    "nav-link text-xs xl:text-sm font-serif font-bold tracking-widest transition-colors uppercase whitespace-nowrap",
                                    isScrolled ? "text-[#1a1a1a] hover:text-white" : "text-white hover:text-brand-orange"
                                )}
                            >
                                {link.name}
                            </Link>
                        </div>
                    ))}

                    {/* Centered Logo */}
                    <div className="flex-1 flex justify-center">
                        <Link href="/" className={cn("block relative transition-all duration-300", isScrolled || isMobileMenuOpen ? "h-12 w-36 sm:h-14 sm:w-40" : "h-16 w-44 sm:h-20 sm:w-56")} onClick={() => setIsMobileMenuOpen(false)}>
                            <Image
                                src="/images/sbh-logo-black-scaled.png"
                                alt="Sandy Beach Hospitality"
                                fill
                                className="object-contain"
                                priority
                            />
                        </Link>
                    </div>

                    {/* Right Links */}
                    {navLinks.slice(3).map((link) => (
                        <div key={link.name} className="flex-1 flex justify-center">
                            <Link
                                href={link.href}
                                className={cn(
                                    "nav-link text-xs xl:text-sm font-serif font-bold tracking-widest transition-colors uppercase whitespace-nowrap",
                                    isScrolled ? "text-[#1a1a1a] hover:text-white" : "text-white hover:text-brand-orange"
                                )}
                            >
                                {link.name}
                            </Link>
                        </div>
                    ))}
                </div>

                {/* Mobile Layout */}
                <div className="lg:flex items-center justify-between">
                    {/* Mobile Menu Button */}
                    <div className="lg:hidden z-20">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={cn("p-2 transition-colors", isScrolled || isMobileMenuOpen ? "text-[#1a1a1a]" : "text-white")}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? (
                                <X className="h-6 w-6 sm:h-8 sm:w-8" />
                            ) : (
                                <Menu className="h-6 w-6 sm:h-8 sm:w-8" />
                            )}
                        </button>
                    </div>

                    {/* Mobile Logo */}
                    <div className="flex-shrink-0 lg:hidden">
                        <Link href="/" className={cn("block relative transition-all duration-300", isScrolled || isMobileMenuOpen ? "h-12 w-36 sm:h-14 sm:w-40" : "h-16 w-44 sm:h-20 sm:w-56")} onClick={() => setIsMobileMenuOpen(false)}>
                            <Image
                                src="/images/sbh-logo-black-scaled.png"
                                alt="Sandy Beach Hospitality"
                                fill
                                className="object-contain"
                                priority
                            />
                        </Link>
                    </div>

                    {/* Empty div for balance on mobile */}
                    <div className="lg:hidden w-10"></div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={cn(
                    "mobile-menu-overlay fixed inset-0 z-0 bg-brand-orange pt-20 sm:pt-24 px-4 sm:px-6 transition-transform duration-300 ease-in-out lg:hidden",
                    isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <nav className="flex flex-col items-center gap-6 sm:gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-xl sm:text-2xl font-serif font-bold tracking-widest text-[#1a1a1a] hover:text-white transition-colors uppercase text-center"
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