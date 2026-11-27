import { Hero } from "@/components/sections/Hero";
import { Positioning } from "@/components/sections/Positioning";
import { MethodPinned } from "@/components/sections/MethodPinned";
import { WhyWasle } from "@/components/sections/WhyWasle";
import { ToolsMarquee } from "@/components/sections/ToolsMarquee";
import { ToolsGrid } from "@/components/sections/ToolsGrid";
import { ShowroomTeaser } from "@/components/sections/ShowroomTeaser";
import { RecruitmentTeaser } from "@/components/sections/RecruitmentTeaser";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { IntroOverlay } from "@/components/intro/IntroOverlay";
import { IntroController } from "@/components/intro/IntroController";

export default function HomePage() {
  return (
    <>
      <IntroOverlay />
      <IntroController />
      <Hero />
      <ToolsMarquee />
      <Positioning />
      <MethodPinned />
      <WhyWasle />
      <ToolsGrid />
      <ShowroomTeaser />
      <RecruitmentTeaser />
      <FinalCTA />
    </>
  );
}
