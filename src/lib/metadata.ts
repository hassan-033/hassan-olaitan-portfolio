import type { Metadata } from "next";
import { site } from "@/data/site";
import { absoluteUrl } from "./site-url";

interface PageMetaInput {
  title: string;
  description: string;
  /** Path of the page, e.g. "/work/fleetiq". Used for the canonical and og:url. */
  path: string;
  /** Use the title exactly as given, without the "| Hassan Olaitan" suffix. */
  absoluteTitle?: boolean;
  /** Set false for pages that should not be indexed. Defaults to true. */
  index?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
}

/** One place that builds title, canonical, Open Graph and Twitter fields, so they cannot drift apart. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  index = true,
  type = "website",
  publishedTime,
}: PageMetaInput): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: index ? undefined : { index: false, follow: true },
    openGraph: {
      type,
      url: absoluteUrl(path),
      title: shareTitle,
      description,
      siteName: site.name,
      locale: "en_GB",
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: shareTitle, description },
  };
}
