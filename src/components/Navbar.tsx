import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/constants';

const SandyLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(100,100)">
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <path
          key={deg}
          transform={`rotate(${deg})`}
          d="M 10 -40 Q 40 -70 60 -40 Q 70 -20 50 -10 Q 30 0 10 -40 Z"
          className="opacity-90"
        />
      ))}
      <circle cx="0" cy="0" r="12" />
    </g>
  </svg>
);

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
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="/" className="flex items-center space-x-3 text-2xl font-serif font-black tracking-tight group">
          <SandyLogo className={`w-10 h-10 animate-spin-slow transition-colors duration-300 ${isScrolled ? 'text-sand-100' : 'text-sand-200 group-hover:text-white'}`} />
          <span className="relative font-serif italic font-bold">
            Sandy Beach
            <span className={`absolute -bottom-1 left-0 w-0 h-1 rounded-full transition-all duration-300 group-hover:w-full bg-white`}></span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-bold transition-colors ${isScrolled ? 'text-white/90 hover:text-white' : 'text-white/90 hover:text-white'}`}
            >
              {link.name}
            </a>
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