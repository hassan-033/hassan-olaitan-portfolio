import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionSplit } from "@/components/ui/SectionSplit";
import { contactRoutes } from "@/data/contact";
import { site } from "@/data/site";
import { isPlaceholder } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Hassan Olaitan about opportunities, partnerships and collaboration in AI engineering, software, research and institutional platforms.",
  path: "/contact",
});

const LINK = "inline-block py-1 text-teal-text underline hover:text-navy";

export default function ContactPage() {
  const { contact } = site;
  const profiles = [
    { label: "LinkedIn", href: contact.linkedin },
    { label: "GitHub", href: contact.github },
  ].filter((p) => !isPlaceholder(p.href));

  return (
    <>
      <PageHeader
        title="Contact"
        intro={
          <p>
            If something on this site is relevant to your work, I would like to hear from
            you. Email is the most reliable way to reach me.
          </p>
        }
      />

      <Section labelledBy="reach-title" rule>
        <SectionSplit id="reach-title" title="Get in touch">
          <dl className="space-y-6">
            <div>
              <dt className="text-small font-medium text-slate-strong">Email</dt>
              <dd className="mt-1 font-serif text-lead">
                <a href={`mailto:${contact.email}`} className={`${LINK} wrap-anywhere`}>
                  {contact.email}
                </a>
              </dd>
            </div>
            {profiles.map((p) => (
              <div key={p.label}>
                <dt className="text-small font-medium text-slate-strong">{p.label}</dt>
                <dd className="mt-1">
                  <a href={p.href} className={`${LINK} wrap-anywhere`}>
                    {p.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt className="text-small font-medium text-slate-strong">Based in</dt>
              <dd className="mt-1">{site.location}</dd>
            </div>
          </dl>
        </SectionSplit>
      </Section>

      <Section tone="surface" labelledBy="topics-title">
        <SectionSplit
          id="topics-title"
          title="What to write about"
          intro={<p>Four common reasons, and what each one is likely to involve.</p>}
        >
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {contactRoutes.map((r) => (
              <li key={r.audience} className="border-t border-line pt-5">
                <h3 className="text-h4">{r.audience}</h3>
                <p className="mt-3 text-slate-strong">{r.topics}</p>
              </li>
            ))}
          </ul>
        </SectionSplit>
      </Section>

      <Section labelledBy="start-title">
        <SectionSplit id="start-title" title="Starting the conversation">
          <p className="max-w-measure font-serif text-lead">
            A few lines on who you are, the problem or opportunity, and any timeframe is
            enough to begin.
          </p>
        </SectionSplit>
      </Section>
    </>
  );
}
