import type { Metadata } from "next";
import { ThinkingEmptyState } from "@/components/thinking/ThinkingEmptyState";
import { ThinkingList } from "@/components/thinking/ThinkingList";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { thinking } from "@/data/thinking";

export const metadata: Metadata = {
  title: "Thinking",
  description:
    "Longer-form writing by Hassan Olaitan on engineering, science, entrepreneurship, leadership, education and learning. Nothing is published yet.",
  alternates: { canonical: "/thinking" },
};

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
