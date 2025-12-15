"use client";
import { FadeIn } from "@/components/ui/fade-in";

export function AboutUs() {
  return (
    <section
      className="relative w-full overflow-hidden bg-cover bg-center bg-no-repeat bg-[url('/images/sandy-beach-hospitality-bg.png')] py-12 sm:py-16 lg:py-24"
      id="about-us"
    >
      <div className="relative flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-0 text-center">
          {/* Header */}
          <FadeIn direction="left">
            <h2
              className="inline-block z-10 border-2 border-dashed pt-2 pb-1 px-15
               text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold tracking-tight text-gray-900 font-roca -rotate-6 bg-stone-100"
            >
              About Us
            </h2>
          </FadeIn>
          <FadeIn direction="right">
            <h2
              className="inline-block z-0 border-2 border-black border-dashed pt-2 pb-1 px-30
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
    </section>
  );
}
