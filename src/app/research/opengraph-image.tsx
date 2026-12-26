import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt =
  "Research by Hassan Olaitan in computational physics and machine learning";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "Research",
    title: "Computational physics and machine learning",
    subtitle:
      "A final-year space physics proposal, a text classification side project and a physics-informed network.",
  });
}
