import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = { title: "Contact", robots: { index: false } };

export default function Page() {
  return (
    <PlaceholderPage
      title="Contact"
      description="Ways to reach Hassan about opportunities, partnerships and collaboration."
      phase={5}
    />
  );
}
