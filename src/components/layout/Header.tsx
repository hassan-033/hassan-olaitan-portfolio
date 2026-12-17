import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { NavLinks } from "./NavLinks";

/**
 * Name on the left, primary navigation on the right. On small screens the links wrap
 * under the name: no menu button, so navigation never depends on JavaScript.
 */
export function Header() {
  return (
    <header className="border-b border-line bg-white">
      <Container className="flex flex-col gap-3 py-5 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="font-serif text-h4 text-navy no-underline">
          {site.name}
        </Link>
        <nav aria-label="Primary">
          <NavLinks items={site.nav} />
        </nav>
      </Container>
    </header>
  );
}
