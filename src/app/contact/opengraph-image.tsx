import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt =
  "Contact Hassan Olaitan about opportunities, partnerships and collaboration";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "Contact",
    title: "Get in touch",
    subtitle:
      "Opportunities, partnerships and collaboration in AI engineering, software and research.",
  });
}
