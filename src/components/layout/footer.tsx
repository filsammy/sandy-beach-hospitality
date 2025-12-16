"use client";

import { useRef } from "react";
import Link from "next/link";
import { Facebook, Instagram, Phone, Mail } from "lucide-react";
import { motion, useInView } from "framer-motion";

export function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <footer
      ref={ref}
      className="relative border-t bg-orange-100 pt-8 sm:pt-12 overflow-hidden"
      id="contact"
    >
      {/* Spinning Background watermark */}
      <motion.div
        initial={{ rotate: 0, opacity: 0 }}
        animate={
          isInView
            ? {
                rotate: 360,
                opacity: 1,
              }
            : { rotate: 0, opacity: 0 }
        }
        transition={{
          rotate: {
            duration: 2,
            ease: "easeInOut",
          },
          opacity: {
            duration: 1,
            ease: "easeOut",
          },
        }}
        className="absolute pointer-events-none opacity-20"
        style={{
          left: "-55%",
          top: "1%",
          width: "150%",
          height: "150%",
          backgroundImage: "url('/images/footer-logo.png')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          backgroundPosition: "center",
          transform: "translateY(-50%)",
          transformOrigin: "center center",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex justify-center px-0 py-10">
        <div className="w-full max-w-7xl">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start text-center md:text-left">
            {/* Left Column */}
            <div className="flex flex-col items-center md:items-start mb-8 md:mb-0 w-full md:w-1/2 pt-10">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-gray-900 font-roca">
                Experience state-of-the art facilities and
                <br className="hidden sm:block" />
                world class personalized service at
                <br className="hidden sm:block" />
                Sandy Beach Hospitality
              </h2>

              <div className="my-4 sm:my-4 h-1 w-40 sm:w-80 md:w-110 bg-black" />

              <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
                <Link
                  href="https://www.facebook.com/profile.php?id=61561543921265"
                  target="_blank"
                  className="rounded-full bg-black p-2 sm:p-3 shadow-sm hover:text-brand-orange hover:shadow-md transition-all hover-lift"
                >
                  <Facebook className="h-5 w-5 sm:h-6 sm:w-6" />
                  <span className="sr-only">Facebook</span>
                </Link>
                <Link
                  href="https://www.instagram.com/sbhph/"
                  target="_blank"
                  className="rounded-full bg-black p-2 sm:p-3 shadow-sm hover:text-brand-orange hover:shadow-md transition-all hover-lift"
                >
                  <Instagram className="h-5 w-5 sm:h-6 sm:w-6" />
                  <span className="sr-only">Instagram</span>
                </Link>
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col items-start w-full md:w-1/2 mt-60 text-brand-orange">
              <div className="flex items-center gap-2 mb-6">
                <div className="rounded-full bg-brand-orange p-2 sm:p-3">
                  <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <p className="text-2xl font-bold font-roca">
                  PHONE:&nbsp;
                  <br />
                  +63-2-8772-6272 loc. 103
                  <br />
                  +63-2-7000-4768
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-brand-orange p-2 sm:p-3">
                  <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <p className="text-2xl font-bold font-roca">
                  EMAIL:&nbsp;
                  <br />
                  info@sandybeachhospitality.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Section - fully covered white overlay */}
      <div className="relative z-10 bg-white/70 border-t border-black">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <p className="text-center text-xs sm:text-sm text-gray-800 font-roboto">
            © {new Date().getFullYear()} Sandy Beach Hospitality. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
