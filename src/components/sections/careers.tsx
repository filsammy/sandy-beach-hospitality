"use client";

import { PlaneTraceImage } from "@/components/ui/plane-trace-image";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";

export function Careers() {
  return (
    <section
      className="relative w-full overflow-hidden py-8 sm:py-12 lg:py-16 bg-[url('/images/sandy-beach-hospitality-bg.png')]"
      id="careers"
    >
      <PlaneTraceImage
        className="top-0 z-0 -right-20 transform -scale-x-100"
        width={400}
        height={400}
        rotation={45}
      />
      <div className="relative flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6 lg:gap-8 items-center">
            {/* Image Section */}
            <FadeIn>
              <div className="lg:hidden">
                <Image
                  src="/images/careers/Mobile-Collage-02_edited.webp"
                  alt="Careers collage"
                  width={400}
                  height={500}
                  className="w-full h-auto mx-auto max-w-sm"
                />
              </div>
              <div className="hidden lg:block">
                <Image
                  src="/images/careers/sandy-beach-hospitaly-collage-2.webp"
                  alt="Careers collage"
                  width={600}
                  height={500}
                  className="w-full max-w-lg h-auto"
                />
              </div>
            </FadeIn>

            {/* Text Section */}
            <div className="text-center space-y-8 w-full">
              <FadeIn>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 font-roca">
                  Careers
                </h2>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="space-y-4 text-lg sm:text-xl font-bold text-brand-orange font-roca">
                  <p>Are you passionate about the Hospitality Industry?</p>
                  <p>
                    At Sandy Beach Hospitality, we&apos;re excited to grow our
                    team with exceptional talent who are eager to make a
                    difference.
                  </p>
                  <p>We want to hear from you!</p>
                </div>
              </FadeIn>

              <FadeIn delay={0.4}>
                <div className="pt-2">
                  <div className="inline-block border-2 border-dashed border-gray-900 py-2 px-4 font-roca">
                    <p className="text-base sm:text-lg font-bold text-gray-900">
                      Email:{" "}
                      <Link
                        href="mailto:duran.angelica@sandybeachhospitality.com"
                        className=" hover:underline decoration-2 underline-offset-4 break-all"
                      >
                        duran.angelica@sandybeachhospitality.com
                      </Link>
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
