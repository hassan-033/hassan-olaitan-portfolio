import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Ventures by Hassan Olaitan: FleetIQ and Learning Hub Africa";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "Ventures",
    title: "Products and initiatives",
    subtitle: "FleetIQ, a prototype, and Learning Hub Africa, a platform in development.",
  });
}
