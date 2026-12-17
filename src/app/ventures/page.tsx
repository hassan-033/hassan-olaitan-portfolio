import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = { title: "Ventures", robots: { index: false } };

export default function Page() {
  return (
    <PlaceholderPage
      title="Ventures"
      description="FleetIQ, Learning Hub Africa and a space for what comes next."
      phase={4}
    />
  );
}
