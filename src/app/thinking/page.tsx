import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = { title: "Thinking", robots: { index: false } };

export default function Page() {
  return (
    <PlaceholderPage
      title="Thinking"
      description="Essays and notes. Nothing is published yet."
      phase={4}
    />
  );
}
