import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt =
  "Experience of Hassan Olaitan: SysServe, Learning Hub Africa, Ramlad Global Technologies and AFIT";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "Experience",
    title: "Professional experience",
    subtitle:
      "AI engineering internship, Learning Hub Africa, freelance web development and education at AFIT.",
  });
}
