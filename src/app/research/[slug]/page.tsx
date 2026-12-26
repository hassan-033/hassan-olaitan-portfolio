import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { ResearchView } from "@/components/research/ResearchView";
import { research } from "@/data/research";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return research.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = research.find((r) => r.slug === slug);
  if (!item) return {};
  return pageMetadata({
    title: `${item.title}: research`,
    description: item.summary,
    path: `/research/${slug}`,
  });
}

export default async function ResearchPage({ params }: PageProps) {
  const { slug } = await params;
  const item = research.find((r) => r.slug === slug);
  if (!item) notFound();
  return <ResearchView item={item} />;
}
