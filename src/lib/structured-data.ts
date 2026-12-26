import { site } from "@/data/site";
import { topicLabel } from "@/data/thinking-topics";
import type { ThinkingPiece } from "@/data/types";
import { isPlaceholder } from "./links";
import { absoluteUrl, getSiteUrl } from "./site-url";

/**
 * Structured data. Every value is already visible on the site (name, description, location, email,
 * profile links, areas of work). Nothing about employers, credentials, awards or publications is added.
 */

const KNOWS_ABOUT = [
  "Artificial intelligence",
  "Text-to-SQL",
  "Software engineering",
  "Backend development",
  "Computational physics",
  "Machine learning",
];

function personId(): string | undefined {
  const base = getSiteUrl();
  return base ? `${base}/#person` : undefined;
}

export function personJsonLd(): Record<string, unknown> {
  const sameAs = [site.contact.linkedin, site.contact.github].filter(
    (l) => !isPlaceholder(l),
  );
  const id = personId();
  const url = absoluteUrl("/");
  return {
    "@type": "Person",
    ...(id ? { "@id": id } : {}),
    name: site.name,
    description: site.description,
    ...(url ? { url } : {}),
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kaduna",
      addressCountry: "NG",
    },
    knowsAbout: KNOWS_ABOUT,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function websiteJsonLd(): Record<string, unknown> {
  const id = personId();
  const url = absoluteUrl("/");
  return {
    "@type": "WebSite",
    name: site.name,
    description: site.description,
    inLanguage: "en",
    ...(url ? { url } : {}),
    author: id ? { "@id": id } : { "@type": "Person", name: site.name },
  };
}

/** Home page: Person and WebSite in one graph. */
export function homeJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [personJsonLd(), websiteJsonLd()],
  };
}

export function aboutJsonLd(): Record<string, unknown> {
  return { "@context": "https://schema.org", ...personJsonLd() };
}

export function articleJsonLd(piece: ThinkingPiece): Record<string, unknown> {
  const url = absoluteUrl(`/thinking/${piece.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: piece.title,
    description: piece.summary,
    datePublished: piece.date,
    articleSection: topicLabel(piece.topic),
    inLanguage: "en",
    author: { "@type": "Person", name: site.name },
    ...(url ? { mainEntityOfPage: url } : {}),
  };
}
