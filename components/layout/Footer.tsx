import Link from "next/link";
import { Container } from "@/components/ui/primitives";
import { indexableServices } from "@/lib/data/services";
import { COMPANY, NETWORK_FALLBACK_COPY, SITE } from "@/lib/site";

/**
 * §39 / invariant 5 — the footer is the site's link-graph backstop. Every
 * commercially important page is reachable in one crawlable hop from every
 * page, so nothing is orphaned.
 *
 * The webdesign city cluster is listed in full because it is the site's
 * strongest existing asset (§1, §10).
 */

const WEBDESIGN_LIMBURG = [
  { href: "/webdesign-tongeren", label: "Webdesign Tongeren" },
  { href: "/webdesign-bilzen", label: "Webdesign Bilzen" },
  { href: "/webdesign-hoeselt", label: "Webdesign Hoeselt" },
  { href: "/webdesign-borgloon", label: "Webdesign Borgloon" },
  { href: "/webdesign-riemst", label: "Webdesign Riemst" },
  { href: "/webdesign-sint-truiden", label: "Webdesign Sint-Truiden" },
  { href: "/webdesign-hasselt", label: "Webdesign Hasselt" },
  { href: "/webdesign-zuid-limburg", label: "Webdesign Zuid-Limburg" },
  { href: "/webdesign-limburg", label: "Webdesign Limburg" },
];

const WEBDESIGN_ELSEWHERE = [
  { href: "/webdesign-brussel", label: "Webdesign Brussel" },
  { href: "/webdesign-antwerpen", label: "Webdesign Antwerpen" },
  { href: "/webdesign-gent", label: "Webdesign Gent" },
  { href: "/webdesign-leuven", label: "Webdesign Leuven" },
  { href: "/webdesign-mechelen", label: "Webdesign Mechelen" },
  { href: "/webdesign-luik", label: "Webdesign Luik" },
  { href: "/webdesign-namen", label: "Webdesign Namen" },
  { href: "/webdesign-belgie", label: "Webdesign België" },
];

const DIENSTEN = [
  { href: "/seo-bureau", label: "SEO bureau" },
  { href: "/webdesign-bureau", label: "Webdesign bureau" },
  { href: "/website-laten-maken", label: "Website laten maken" },
  { href: "/creation-site-web", label: "Création site web (FR)" },
  { href: "/web-development-company", label: "Web development (EN)" },
  { href: "/startup-website", label: "Startup website" },
  { href: "/mvp-development", label: "MVP development" },
  { href: "/maatwerk-software", label: "Maatwerk software" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ href: string; label: string }>;
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      {/*
        §47 — touch targets. A bare 17px-tall text link is hard to hit on a
        phone, so links get vertical padding on small screens (≈33px of hit
        area, clearing the 24px WCAG 2.5.8 minimum with margin) and tighten
        back up at md where a precise pointer is likely.
      */}
      <ul className="mt-3 space-y-1 md:mt-4 md:space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="block py-2 text-sm text-white/60 transition-colors hover:text-white md:py-0"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const services = indexableServices();

  return (
    <footer className="bg-ink text-white">
      <Container>
        <div className="py-14 md:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <p className="text-base font-semibold">{SITE.name}</p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">
                SEO en webdesign voor KMO&apos;s en zelfstandigen in {SITE.primaryCity} en heel{" "}
                {SITE.primaryRegion}.
              </p>

              <address className="mt-5 not-italic text-sm text-white/60">
                {/* §8 — locality only. No street address is claimed, because none is verified. */}
                <p>
                  {COMPANY.city}
                  {COMPANY.postalCode ? ` ${COMPANY.postalCode}` : ""}, {COMPANY.region}
                </p>
                {COMPANY.email ? (
                  <p className="mt-2">
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="inline-block py-1.5 transition-colors hover:text-white md:py-0"
                    >
                      {COMPANY.email}
                    </a>
                  </p>
                ) : null}
                {COMPANY.phone ? (
                  <p className="mt-1">
                    <a
                      href={`tel:${COMPANY.phone}`}
                      className="inline-block py-1.5 transition-colors hover:text-white md:py-0"
                    >
                      {COMPANY.phoneDisplay ?? COMPANY.phone}
                    </a>
                  </p>
                ) : null}
              </address>
            </div>

            <FooterColumn title="Diensten" links={DIENSTEN} />
            <FooterColumn title="Webdesign in Limburg" links={WEBDESIGN_LIMBURG} />

            <div className="space-y-8">
              <FooterColumn title="Webdesign elders" links={WEBDESIGN_ELSEWHERE} />
              <FooterColumn
                title="Bedrijf zoeken"
                links={[
                  { href: "/bedrijf-zoeken", label: "Alle diensten" },
                  ...services.slice(0, 5).map((s) => ({
                    href: `/${s.slug}`,
                    label: s.displayName,
                  })),
                  { href: "/leads", label: "Aanvragen ontvangen" },
                ]}
              />
            </div>
          </div>

          <p className="mt-12 max-w-md text-sm text-white/45">{NETWORK_FALLBACK_COPY}</p>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/45">
            © {new Date().getFullYear()} {SITE.legalName}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/kennisbank" className="inline-block py-1.5 text-sm text-white/45 transition-colors hover:text-white md:py-0">
                Kennisbank
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="inline-block py-1.5 text-sm text-white/45 transition-colors hover:text-white md:py-0">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="inline-block py-1.5 text-sm text-white/45 transition-colors hover:text-white md:py-0">
                Voorwaarden
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
