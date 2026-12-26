import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleJsonLd } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/thinking/ArticleView";
import { thinking } from "@/data/thinking";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return thinking.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const piece = thinking.find((t) => t.slug === slug);
  if (!piece) return {};
  return pageMetadata({
    title: piece.title,
    description: piece.summary,
    path: `/thinking/${slug}`,
    type: "article",
    publishedTime: piece.date,
  });
}

export default async function ThinkingArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const piece = thinking.find((t) => t.slug === slug);
  if (!piece) notFound();
  return (
    <>
      <JsonLd data={articleJsonLd(piece)} />
      <ArticleView piece={piece} />
    </>
  );
}
