import { Hero } from "@/components/sections/hero";
import { AboutUs } from "@/components/sections/about-us";
import { Brands } from "@/components/sections/brands";
import { EatDrink } from "@/components/sections/eat-drink";
import { TravellersChoice } from "@/components/sections/travellers-choice";
import { Features } from "@/components/sections/features";
import { Events } from "@/components/sections/events";
import { Careers } from "@/components/sections/careers";
import { SocialFeed } from "@/components/sections/social-feed";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <AboutUs />
      <Brands />
      <EatDrink />
      <TravellersChoice />
      <Features />
      <Events />
      <Careers />
      <SocialFeed />
    </main>
  );
}
