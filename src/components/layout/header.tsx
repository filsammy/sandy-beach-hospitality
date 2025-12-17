"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

type NavLinkItem = {
  name: string;
  href: string;
};

const NavLink = ({
  link,
  isScrolled,
}: {
  link: NavLinkItem;
  isScrolled: boolean;
}) => (
  <Link
    href={link.href}
    className={cn(
      "nav-link text-lg font-serif font-bold tracking-wide transition-colors whitespace-nowrap m-3",
      isScrolled
        ? "text-[#1a1a1a] hover:text-white"
        : "text-white hover:text-brand-orange"
    )}
  >
    {link.name}
  </Link>
);

const Logo = ({
  onClick,
  isScrolled,
  isMobileMenuOpen,
}: {
  onClick?: () => void;
  isScrolled: boolean;
  isMobileMenuOpen?: boolean;
}) => (
  <Link
    href="/"
    className="block relative h-20 w-40 sm:h-29 sm:w-44 transition-opacity duration-300"
    onClick={onClick}
  >
    <Image
      src="/images/sbh-logo-black-scaled.png"
      alt="Sandy Beach Hospitality"
      fill
      className={cn(
        "object-contain transition-all duration-300",
        !isScrolled && !isMobileMenuOpen ? "brightness-0 invert" : ""
      )}
    />
  </Link>
);

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const navLinks: NavLinkItem[] = [
    { name: "About Us", href: "#about-us" },
    { name: "Eat & Drink", href: "#eat-drink" },
    { name: "Features", href: "#features" },
    { name: "Events", href: "#events" },
    { name: "Careers", href: "#careers" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled || isMobileMenuOpen
          ? "bg-brand-orange shadow-md"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        {/* Desktop Layout */}
        <div className="hidden lg:flex items-center justify-between py-2">
          {/* Left Link Group */}
          <div className="flex-1 flex justify-end gap-x-15">
            {navLinks.slice(0, 3).map((link) => (
              <NavLink key={link.name} link={link} isScrolled={isScrolled} />
            ))}
          </div>

          {/* Centered Logo */}
          <div className="flex-none mx-10">
            <Logo isScrolled={isScrolled} />
          </div>

          {/* Right Link Group */}
          <div className="flex-1 flex justify-start gap-x-15">
            {navLinks.slice(3).map((link) => (
              <NavLink key={link.name} link={link} isScrolled={isScrolled} />
            ))}
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden flex items-center justify-between py-2">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "p-2 transition-colors z-20",
              isScrolled || isMobileMenuOpen ? "text-[#1a1a1a]" : "text-white"
            )}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 sm:h-8 sm:w-8" />
            ) : (
              <Menu className="h-6 w-6 sm:h-8 sm:w-8" />
            )}
          </button>

          {/* Mobile Logo */}
          <Logo
            onClick={() => setIsMobileMenuOpen(false)}
            isScrolled={isScrolled}
            isMobileMenuOpen={isMobileMenuOpen}
          />

          {/* Empty div for balance */}
          <div className="w-10"></div>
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
