import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Thinking: longer-form writing by Hassan Olaitan";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "Thinking",
    title: "Longer-form writing",
    subtitle:
      "Engineering, science, entrepreneurship, leadership, education and learning.",
  });
}
