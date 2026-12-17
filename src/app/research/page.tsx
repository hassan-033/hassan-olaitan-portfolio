import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = { title: "Research", robots: { index: false } };

export default function Page() {
  return (
    <PlaceholderPage
      title="Research"
      description="Scientific explorations in computational physics and machine learning."
      phase={4}
    />
  );
}
