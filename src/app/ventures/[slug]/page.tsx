import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { VentureView } from "@/components/ventures/VentureView";
import { ventures } from "@/data/ventures";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return ventures.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const venture = ventures.find((v) => v.slug === slug);
  if (!venture) return {};
  return pageMetadata({
    title: `${venture.title}: venture`,
    description: venture.summary,
    path: `/ventures/${slug}`,
  });
}

export default async function VenturePage({ params }: PageProps) {
  const { slug } = await params;
  const venture = ventures.find((v) => v.slug === slug);
  if (!venture) notFound();
  return <VentureView venture={venture} />;
}
