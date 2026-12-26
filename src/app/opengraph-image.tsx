import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Hassan Olaitan: engineer, researcher, builder, entrepreneur";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "Personal innovation platform",
    title: "Hassan Olaitan",
    subtitle:
      "Engineer, researcher, builder and entrepreneur working on AI systems, software and computational science.",
  });
}
