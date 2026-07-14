import { Hero } from "@/components/sections/Hero";
import { Positioning } from "@/components/sections/Positioning";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { MethodPinned } from "@/components/sections/MethodPinned";
import { WhyWasle } from "@/components/sections/WhyWasle";
import { ToolsMarquee } from "@/components/sections/ToolsMarquee";
import { ToolsGrid } from "@/components/sections/ToolsGrid";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { RecruitmentTeaser } from "@/components/sections/RecruitmentTeaser";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ToolsMarquee />
      <Positioning />
      <ServicesOverview />
      <MethodPinned />
      <WhyWasle />
      <ToolsGrid />
      <ProjectsShowcase />
      <RecruitmentTeaser />
      <FinalCTA />
    </>
  );
}
