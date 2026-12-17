import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { isPlaceholder } from "@/lib/links";

export function ContactCTA() {
  const { contact } = site;
  const externals = [
    { label: "LinkedIn", href: contact.linkedin },
    { label: "GitHub", href: contact.github },
  ].filter((l) => !isPlaceholder(l.href));

  return (
    <Section labelledBy="contact-title">
      <SectionSplit id="contact-title" title="Start a conversation">
        <p className="max-w-measure font-serif text-lead">
          For opportunities, partnerships or collaboration, email is the quickest route.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href={`mailto:${contact.email}`}>Email Hassan</Button>
          <Button href="/contact" variant="secondary">
            Other ways to connect
          </Button>
          {externals.map((l) => (
            <Button key={l.label} href={l.href} variant="link">
              {l.label}
            </Button>
          ))}
        </div>
      </SectionSplit>
    </Section>
  );
}
