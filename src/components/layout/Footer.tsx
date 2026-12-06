import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { Pending } from "@/components/ui/Placeholder";
import { contact, navigation, site, socials } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-forest-975">
      <Container className="flex flex-col gap-16 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="flex flex-col gap-6 md:col-span-5">
            <Link href="/#home" aria-label="Samarthya: back to top" className="self-start">
              <Logo />
            </Link>
            <p className="eyebrow text-gold-400">{site.tagline.join(" · ")}</p>
            <p className="max-w-sm text-small text-ink-muted">{site.description}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="eyebrow mb-5 font-sans text-ink-subtle">Explore</h2>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={`/${item.href}`} className="text-small text-ink-muted transition-colors hover:text-gold-300">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3 text-small md:col-span-4">
            <h2 className="eyebrow mb-2 font-sans text-ink-subtle">Contact</h2>
            <p className="text-ink-muted">Email: {contact.email ?? <Pending />}</p>
            <p className="text-ink-muted">Phone: {contact.phone ?? <Pending />}</p>
            <p className="text-ink-muted">Address: {contact.address ?? <Pending />}</p>
            {socials.length > 0 && (
              <ul className="mt-3 flex gap-5">
                {socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-ink-muted hover:text-gold-300">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line pt-8 text-small text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {site.copyrightYear} {site.name}. All rights reserved.</p>
          <Link href="/credits" className="transition-colors hover:text-gold-300">
            Image credits
          </Link>
        </div>
      </Container>
    </footer>
  );
}
