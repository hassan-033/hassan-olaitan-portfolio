import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { research } from "@/data/research";
import { thinking } from "@/data/thinking";
import { ventures } from "@/data/ventures";
import { absoluteUrl } from "@/lib/site-url";

/** Every public, indexable route. Empty until a site URL is configured, because sitemap URLs must be absolute. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/work",
    "/experience",
    "/research",
    "/ventures",
    "/contact",
    // Thinking is indexable only once something is published.
    ...(thinking.length > 0
      ? ["/thinking", ...thinking.map((t) => `/thinking/${t.slug}`)]
      : []),
    ...caseStudies.map((c) => `/work/${c.slug}`),
    ...research.map((r) => `/research/${r.slug}`),
    ...ventures.map((v) => `/ventures/${v.slug}`),
  ];
  return paths.flatMap((path) => {
    const url = absoluteUrl(path);
    return url ? [{ url }] : [];
  });
}
