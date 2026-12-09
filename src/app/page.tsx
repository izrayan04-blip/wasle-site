import { Hero } from "@/components/sections/Hero";
import { HomeWork } from "@/components/sections/HomeWork";
import { HomeServices } from "@/components/sections/HomeServices";
import { HomeStore } from "@/components/sections/HomeStore";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { IntroOverlay } from "@/components/intro/IntroOverlay";
import { IntroController } from "@/components/intro/IntroController";

export default function HomePage() {
  return (
    <>
      <IntroOverlay />
      <IntroController />
      <Hero />
      <HomeWork />
      <HomeServices />
      <HomeStore />
      <FinalCTA />
    </>
  );
}
