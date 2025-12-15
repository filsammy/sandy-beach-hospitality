"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/ui/fade-in";

const BRANDS = [
  {
    name: "Canvas Boutique Hotel",
    location: "Puerto Princesa, Palawan",
    image: "/images/brands/canvas-1.png",
    link: "https://canvasboutiquehotel.com/?utm_source=sbh-website",
    color: "bg-blue-500",
  },
  {
    name: "The Strand Boutique Resort",
    location: "Station 1, Boracay",
    image: "/images/brands/strand-1.png",
    link: "https://www.strandboracay.com/?utm_source=sbh-website",
    color: "bg-teal-500",
  },
  {
    name: "Spin Designer Hostel",
    location: "El Nido, Palawan",
    image: "/images/brands/spin-1.png",
    link: "https://spinhostel.com/?utm_source=sbh-website",
    color: "bg-orange-500",
  },
];

export function Brands() {
  return (
    <section
      className="relative w-full overflow-hidden bg-cover bg-center bg-no-repeat bg-[url('/images/sandy-beach-hospitality-bg.png')] py-8 sm:py-12 lg:py-16"
      id="brands"
    >
      <div className="relative flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:gap-10 md:grid-cols-2 lg:grid-cols-3">
            {BRANDS.map((brand, index) => (
              <div key={brand.name} className="w-full max-w-sm mx-auto">
                <FadeIn
                  delay={index * 0.2}
                  className="group relative flex flex-col items-center text-center h-full"
                >
                  <Link
                    href={brand.link}
                    target="_blank"
                    className="relative block w-full mx-auto overflow-hidden"
                  >
                    <div className="relative w-full aspect-[4/5]">
                      <Image
                        src={brand.image}
                        alt={brand.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105 rounded-lg"
                        sizes="(max-width: 768px) 85vw, (max-width: 1024px) 40vw, 350px"
                      />
                    </div>
                  </Link>

                  <div className="mt-4 sm:mt-5 flex flex-col items-center">
                    {/* Decorative Tear */}

                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-black font-roca">
                      <Link
                        href={brand.link}
                        target="_blank"
                        className="hover:text-brand-orange transition-colors"
                      >
                        {brand.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-black uppercase tracking-widest font-roboto">
                      {brand.location}
                    </p>
                  </div>
                </FadeIn>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
