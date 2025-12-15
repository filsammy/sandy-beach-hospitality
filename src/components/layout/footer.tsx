"use client";

import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="border-t bg-gray-50 pt-8 sm:pt-12 pb-6 sm:pb-8"
      id="contact"
    >
      <div className="relative flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-gray-900 font-roca">
              Experience state-of-the art facilities and
              <br className="hidden sm:block" />
              world class personalized service at
              <br className="hidden sm:block" />
              Sandy Beach Hospitality
            </h2>

            <div className="my-6 sm:my-8 h-px w-20 sm:w-24 md:w-32 bg-gray-300" />

            <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
              <Link
                href="https://www.facebook.com/profile.php?id=61561543921265"
                target="_blank"
                className="rounded-full bg-white p-2 sm:p-3 shadow-sm hover:text-brand-orange hover:shadow-md transition-all hover-lift"
              >
                <Facebook className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href="https://www.instagram.com/sbhph/"
                target="_blank"
                className="rounded-full bg-white p-2 sm:p-3 shadow-sm hover:text-brand-orange hover:shadow-md transition-all hover-lift"
              >
                <Instagram className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
            <Link
              href="https://www.instagram.com/sbhph/"
              target="_blank"
              className="text-lg sm:text-xl font-bold hover:text-brand-orange transition-colors mb-6 sm:mb-8 font-roca"
            >
              @sbhph
            </Link>
          </div>

          <div className="border-t border-gray-200 pt-6 sm:pt-8 mt-6 sm:mt-8">
            <p className="text-center text-xs sm:text-sm text-gray-500 font-roboto">
              © {new Date().getFullYear()} Sandy Beach Hospitality. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
