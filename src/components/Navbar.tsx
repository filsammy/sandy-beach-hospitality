'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '@/lib/constants';


import Image from 'next/image';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${isScrolled
    ? 'bg-ocean-500/95 backdrop-blur-md shadow-lg py-4 text-white border-ocean-400'
    : 'bg-transparent py-8 text-white border-transparent'
    }`;

  return (
    <nav className={navClasses}>
      <div className="flex items-center justify-between h-20 max-w-[1140px] mx-auto px-4">
        {/* Logo */}
        <Link href="/" className="relative z-50 flex items-center gap-2 group">
          <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden rounded-full border-2 border-white/20 group-hover:border-white/50 transition-colors">
            <Image
              src="/images/sandy-beach-hospitality-mark-logo-300x300.png"
              alt="Sandy Beach Hospitality"
              fill
              className="object-cover"
            />
          </div>
          <span className={`text-lg md:text-xl font-serif font-bold tracking-wide transition-colors duration-300 ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            Sandy Beach
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'Destinations', 'Experiences', 'About', 'Contact'].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className={`text-sm font-medium tracking-wider uppercase hover:text-ocean-400 transition-colors duration-300 ${isScrolled ? 'text-slate-800' : 'text-white'}`}
            >
              {item}
            </Link>
          ))}
          <button className={`border-2 px-8 py-3 text-sm font-bold rounded-full transition-all duration-300 transform hover:scale-105 ${isScrolled
            ? 'border-white text-white hover:bg-white hover:text-ocean-500'
            : 'border-white text-white hover:bg-white hover:text-ocean-900'
            }`}>
            Book Now!
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-sand-100 shadow-xl py-8 px-6 flex flex-col space-y-6 text-center animate-fade-in rounded-b-3xl text-slate-800">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-bold py-2 text-lg hover:text-ocean-500"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-ocean-500 text-white px-8 py-4 rounded-full font-bold text-lg mt-4 hover:bg-ocean-600 transition-colors shadow-lg shadow-ocean-200">
            Book Your Stay!
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;