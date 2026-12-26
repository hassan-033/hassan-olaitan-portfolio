import { notFound } from "next/navigation";
import { ventures } from "@/data/ventures";
import { STATUS } from "@/lib/status";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Venture page by Hassan Olaitan";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return ventures.map((v) => ({ slug: v.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const venture = ventures.find((v) => v.slug === slug);
  if (!venture) notFound();
  return renderOgCard({
    eyebrow: "Venture",
    title: venture.title,
    subtitle: `${STATUS[venture.status].label}. ${venture.summary}`,
  });
}
