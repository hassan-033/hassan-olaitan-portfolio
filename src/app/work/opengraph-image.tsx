import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt =
  "Work by Hassan Olaitan: projects and professional work, each with its real status";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "Work",
    title: "Projects and professional work",
    subtitle:
      "Each project shows its problem, context, contribution, approach and real status.",
  });
}
