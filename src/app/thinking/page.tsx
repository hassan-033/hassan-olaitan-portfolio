import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ThinkingEmptyState } from "@/components/thinking/ThinkingEmptyState";
import { ThinkingList } from "@/components/thinking/ThinkingList";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { thinking } from "@/data/thinking";

// While nothing is published the page is a short statement of scope, so it is kept out of
// search results and the sitemap. It becomes indexable as soon as the first piece exists.
export const metadata: Metadata = pageMetadata({
  title: "Thinking",
  description:
    "Longer-form writing by Hassan Olaitan on engineering, science, entrepreneurship, leadership, education and learning. Nothing is published yet.",
  path: "/thinking",
  index: thinking.length > 0,
});

export default function ThinkingPage() {
  return (
    <>
      <PageHeader
        title="Thinking"
        intro={
          <p>
            A space for longer-form writing on engineering, science, entrepreneurship,
            leadership, education and learning.
          </p>
        }
      />
      {thinking.length === 0 ? (
        <ThinkingEmptyState />
      ) : (
        <Section labelledBy="page-title" rule>
          <ThinkingList pieces={thinking} />
        </Section>
      )}
    </>
  );
}
