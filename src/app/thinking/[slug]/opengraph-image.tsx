import { notFound } from "next/navigation";
import { thinking } from "@/data/thinking";
import { topicLabel } from "@/data/thinking-topics";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Thinking page by Hassan Olaitan";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return thinking.map((t) => ({ slug: t.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const piece = thinking.find((t) => t.slug === slug);
  if (!piece) notFound();
  return renderOgCard({
    eyebrow: `Thinking: ${topicLabel(piece.topic)}`,
    title: piece.title,
    subtitle: piece.summary,
  });
}
