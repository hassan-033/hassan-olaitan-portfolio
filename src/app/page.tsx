import { AreasOfExploration } from "@/components/sections/AreasOfExploration";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { ThinkingSection } from "@/components/sections/ThinkingSection";
import { Vision } from "@/components/sections/Vision";

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedWork />
      <AreasOfExploration />
      <ExperienceSection />
      <ThinkingSection />
      <Vision />
      <ContactCTA />
    </>
  );
}
