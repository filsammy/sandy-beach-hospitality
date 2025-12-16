"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/ui/fade-in";

const EAT_DRINK = [
  {
    name: "Bar 147",
    image: "/images/eat-drink/bar-147.png",
    link: "https://www.instagram.com/bar147ph/",
    description: "Puerto Princesa's premier speakeasy bar.",
  },
  {
    name: "Painted Table",
    image: "/images/eat-drink/painted-table.png",
    link: "https://www.instagram.com/paintedtablebycanvas/",
    description: "A culinary journey of flavors.",
  },
  {
    name: "Mahogany Lounge",
    image: "/images/eat-drink/strand.png",
    link: "https://www.instagram.com/strandmahogany/",
    description: "Relaxing ambiance with exquisite drinks.",
  },
];

export function EatDrink() {
  return (
    <section
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16 bg-[url('/images/sandy-beach-hospitality-bg.png')]"
      id="eat-drink"
    >
      <div className="relative flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-6xl">
          <FadeIn>
            <div className="mb-8 sm:mb-10 text-center">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-gray-900 font-roca mb-10">
                Eat and Drink
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:gap-10 md:grid-cols-2 lg:grid-cols-3">
            {EAT_DRINK.map((item, index) => (
              <div key={item.name} className="w-full max-w-sm mx-auto">
                <FadeIn delay={index * 0.2} className="h-full">
                  <div className="group relative flex flex-col items-center text-center">
                    <Link
                      href={item.link}
                      target="_blank"
                      className="relative block w-full overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 hover-lift"
                    >
                      <div className="relative w-full aspect-[4/5] image-overlay">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          sizes="(max-width: 768px) 85vw, (max-width: 1024px) 40vw, 350px"
                        />
                      </div>
                    </Link>

                    <div className="mt-4 sm:mt-5 flex flex-col items-center">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 font-roca">
                        <Link
                          href={item.link}
                          target="_blank"
                          className="hover:text-brand-orange transition-colors"
                        >
                          {item.name}
                        </Link>
                      </h3>
                    </div>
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
