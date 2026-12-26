import { notFound } from "next/navigation";
import { research } from "@/data/research";
import { STATUS } from "@/lib/status";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Research page by Hassan Olaitan";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return research.map((r) => ({ slug: r.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = research.find((r) => r.slug === slug);
  if (!item) notFound();
  return renderOgCard({
    eyebrow: "Research",
    title: item.title,
    subtitle: `${STATUS[item.status].label}. ${item.summary}`,
  });
}
