import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

/** Phase 1 placeholder. The real home page (eight sections) is built in Phase 2. */
export default function Home() {
  return (
    <Container className="py-(--section-space)">
      <p className="text-small text-slate-strong">{site.positioning.join(". ")}.</p>
      <h1 className="mt-4 max-w-measure font-serif text-display">{site.name}</h1>
      <p className="mt-6 max-w-measure font-serif text-lead text-slate-strong">{site.description}</p>
      <p className="mt-10 text-small text-slate-strong">
        Phase 1 foundation. The home page is built in Phase 2.
      </p>
      <div className="mt-4">
        <Button href="/design-system" variant="link">
          View the design system reference
        </Button>
      </div>
    </Container>
  );
}
