"use client";

import { PlaneTraceImage } from "@/components/ui/plane-trace-image";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";

const AWARDS = [
  {
    name: "Spin Designer Hostel",
    year: "2025",
    image: "/images/awards/2025.webp",
    link: "https://www.tripadvisor.com/Hotel_Review-g294256-d8434211-Reviews-Spin_Designer_Hostel-El_Nido_Palawan_Island_Palawan_Province_Mimaropa.html",
  },
  {
    name: "Spin Designer Hostel",
    year: "2024",
    image: "/images/awards/2024.webp",
    link: "https://www.tripadvisor.com/Hotel_Review-g294256-d8434211-Reviews-Spin_Designer_Hostel-El_Nido_Palawan_Island_Palawan_Province_Mimaropa.html",
  },
  {
    name: "Canvas Boutique Hotel",
    year: "2024",
    image: "/images/awards/2024.webp",
    link: "https://www.tripadvisor.com/Hotel_Review-g294257-d8778352-Reviews-Canvas_Boutique_Hotel-Puerto_Princesa_Palawan_Island_Palawan_Province_Mimaropa.html",
  },
  {
    name: "The Strand Boutique Resort",
    year: "2024",
    image: "/images/awards/2024.webp",
    link: "https://www.tripadvisor.com/Hotel_Review-g25412148-d652499-Reviews-The_Strand_Boutique_Resort-Balabag_Boracay_Malay_Aklan_Province_Panay_Island_Visayas.html",
  },
];

export function TravellersChoice() {
  return (
    <section className="relative w-full overflow-hidden bg-gray-50 py-8 sm:py-12 lg:py-16 bg-[url('/images/sandy-beach-hospitality-bg.png')]">
      <PlaneTraceImage
        className="top-0 -left-30"
        width={280}
        height={280}
        rotation={60}
      />
      <div className="relative flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-6xl">
          <FadeIn>
            <div className="mb-8 sm:mb-10 text-center">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-gray-900 font-roca">
                Traveller&apos;s Choice
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:gap-10 lg:grid-cols-4">
            {AWARDS.map((award, index) => (
              <div
                key={`${award.name}-${index}`}
                className="w-full flex flex-col items-center"
              >
                <FadeIn
                  delay={index * 0.1}
                  className="flex flex-col items-center w-full"
                >
                  <Link
                    href={award.link}
                    target="_blank"
                    className="block w-full max-w-[180px] overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 hover-lift"
                  >
                    <Image
                      src={award.image}
                      alt={`${award.name} Traveller's Choice Award ${award.year}`}
                      width={255}
                      height={300}
                      className="w-full h-auto"
                      sizes="(max-width: 768px) 40vw, (max-width: 1024px) 20vw, 180px"
                    />
                  </Link>
                  <h3 className="mt-3 sm:mt-4 text-center text- font-semibold text-gray-700 font-roca">
                    <Link
                      href={award.link}
                      target="_blank"
                      className="hover:text-brand-orange transition-colors"
                    >
                      {award.name}
                    </Link>
                  </h3>
                </FadeIn>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
