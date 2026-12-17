import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = { title: "Work", robots: { index: false } };

export default function Page() {
  return (
    <PlaceholderPage
      title="Work"
      description="Projects and case studies, each with its real status."
      phase={3}
    />
  );
}
