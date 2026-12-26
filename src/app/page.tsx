import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeJsonLd } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/data/site";
import { AreasOfExploration } from "@/components/sections/AreasOfExploration";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { ThinkingSection } from "@/components/sections/ThinkingSection";
import { Vision } from "@/components/sections/Vision";

export const metadata: Metadata = pageMetadata({
  title: `${site.name}: engineer, researcher, builder, entrepreneur`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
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
