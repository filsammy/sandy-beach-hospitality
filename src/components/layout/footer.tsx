"use client";

import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t bg-gray-50 pt-16 pb-8" id="contact">
            <div className="container px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center text-center">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl md:text-4xl">
                        Experience state-of-the art facilities and<br className="hidden sm:block" />
                        world class personalized service at<br className="hidden sm:block" />
                        Sandy Beach Hospitality
                    </h2>

                    <div className="my-8 h-px w-24 bg-gray-300 md:w-32" />

                    <div className="flex items-center gap-6 mb-8">
                        <Link href="https://www.facebook.com/profile.php?id=61561543921265" target="_blank" className="rounded-full bg-white p-3 shadow-sm hover:text-primary hover:shadow-md transition-all">
                            <Facebook className="h-6 w-6" />
                            <span className="sr-only">Facebook</span>
                        </Link>
                        <Link href="https://www.instagram.com/sbhph/" target="_blank" className="rounded-full bg-white p-3 shadow-sm hover:text-primary hover:shadow-md transition-all">
                            <Instagram className="h-6 w-6" />
                            <span className="sr-only">Instagram</span>
                        </Link>
                    </div>
                    <Link href="https://www.instagram.com/sbhph/" target="_blank" className="text-xl font-bold hover:text-primary transition-colors mb-12">
                        @sbhph
                    </Link>
                </div>

                <div className="border-t border-gray-200 pt-8 mt-8">
                    <p className="text-center text-sm text-gray-500">
                        © {new Date().getFullYear()} Sandy Beach Hospitality. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
