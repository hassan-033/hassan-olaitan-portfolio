import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { isPlaceholder } from "@/lib/links";

export function Footer() {
  const { contact } = site;
  const externals = [
    { label: "LinkedIn", href: contact.linkedin },
    { label: "GitHub", href: contact.github },
  ].filter((l) => !isPlaceholder(l.href));

  return (
    <footer className="border-t border-line bg-white">
      <Container className="grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-serif text-h4 text-navy">{site.name}</p>
          <p className="mt-2 text-small text-slate-strong">
            {site.positioning.join(". ")}.
          </p>
          <p className="mt-1 text-small text-slate-strong">{site.location}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-small">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block py-1 text-slate-strong hover:text-navy"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-small md:col-span-5">
          <ul className="space-y-2">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-block py-1 text-teal-text underline wrap-anywhere hover:text-navy"
              >
                {contact.email}
              </a>
            </li>
            {externals.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="inline-block py-1 text-teal-text underline hover:text-navy"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <Container className="pb-10">
        <p className="text-caption text-slate-strong">
          &copy; {new Date().getFullYear()} {site.name}
        </p>
      </Container>
    </footer>
  );
}
