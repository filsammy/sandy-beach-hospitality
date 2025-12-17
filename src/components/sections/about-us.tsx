"use client";
import { PlaneTraceImage } from "@/components/ui/plane-trace-image";
import { FadeIn } from "@/components/ui/fade-in";
import Image from "next/image";
import Link from "next/link";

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

export function AboutUs() {
  return (
    <section
      className="relative w-full overflow-hidden bg-cover bg-center bg-no-repeat bg-[url('/images/sandy-beach-hospitality-bg.png')] py-12 sm:py-16 lg:py-24"
      id="about-us"
    >
      <PlaneTraceImage
        className="absolute top-1/8 -right-40 -scale-x-100 opacity-60"
        width={450}
        height={450}
        rotation={50}
      />
      <div className="relative flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-0 text-center">
          {/* Header */}
          <FadeIn direction="left">
            <h2
              className="inline-block z-20 border-2 border-dashed pt-2 pb-1 px-15
               text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold tracking-tight text-gray-900 font-roca -rotate-6 bg-stone-100"
            >
              About Us
            </h2>
          </FadeIn>
          <FadeIn direction="right">
            <h2
              className="inline-block z-20 border-2 border-black border-dashed pt-2 pb-1 px-30
               text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold tracking-tight text-brand-orange font-roca"
            >
              Hey There Wanderers!
            </h2>
          </FadeIn>

          {/* Content */}
          <div className="mx-auto flex w-full max-w-none flex-col items-center text-left mt-5">
            <FadeIn direction="right" delay={0.3}>
              <p className="text-base leading-relaxed text-black font-roboto">
                We&apos;re your go-to-hospitality crew based right here in the
                Philippines. Each of our concepts are unique. We want them to be
                as awesome as the beach itself—earthy, delightful, and
                one-of-a-kind. Picture interesting spaces, epic experiences, and
                our signature warm hospitality welcoming you in.
                <br />
                <br />
                We&apos;re all about adding some flavor to the cultural convo of
                our island homes, and inspiring you to dive deeper – into
                yourself, into connecting with fellow travelers, the local
                community, and the environment. We created these spaces with you
                in mind, hoping you&apos;ll feel right at home with us.
                <br />
                <br />
                So come on in, kick back, and make yourself at home. We&apos;ve
                got your beachy paradise waiting for you!
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
      <div className="relative z-30 flex justify-center px-4 sm:px-6 lg:px-8 mt-10">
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
