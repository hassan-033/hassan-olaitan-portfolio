import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "About Hassan Olaitan: background, interests and approach";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "About",
    title: "Background, interests and approach",
    subtitle:
      "A final-year Physics with Electronics student who builds AI-enabled software.",
  });
}
