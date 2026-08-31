"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { buttonClass, Container, cx } from "@/components/ui/primitives";

/**
 * §13 — primary navigation. Deliberately short: the full taxonomy is NOT
 * exposed here (§12).
 */
const NAV = [
  { href: "/diensten", label: "Diensten" },
  { href: "/portfolio", label: "Cases" },
  { href: "/werkwijze", label: "Werkwijze" },
  { href: "/over-solyn", label: "Over Solyn" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();

  // Close the mobile menu on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock scroll behind the open mobile menu.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur supports-[backdrop-filter]:bg-canvas/75">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 md:h-18">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Solyn Global — home">
            <Image
              src="/images/solyn-logo-a_z-gh_B.webp"
              alt=""
              width={32}
              height={32}
              priority
              className="h-8 w-8 rounded"
            />
            <span className="text-base font-semibold tracking-tight text-ink">Solyn Global</span>
          </Link>

          <nav aria-label="Hoofdnavigatie" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cx(
                        "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        active ? "text-accent" : "text-ink-muted hover:text-ink",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {/* §13 — consumer entry point sits beside the B2B CTA, not inside the nav list. */}
            <Link href="/bedrijf-zoeken" className={buttonClass("secondary", "md")}>
              Ik zoek een bedrijf
            </Link>
            <Link href="/book" className={buttonClass("primary", "md")}>
              Gratis SEO-audit
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={menuId}
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-ink lg:hidden"
          >
            <span className="sr-only">{open ? "Menu sluiten" : "Menu openen"}</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {/* Mobile menu — a distinct layout state, not a scaled desktop nav (§47). */}
      <div
        id={menuId}
        hidden={!open}
        className="border-t border-line bg-canvas lg:hidden"
      >
        <Container>
          <nav aria-label="Mobiele navigatie" className="py-4">
            <ul className="flex flex-col">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-12 items-center border-b border-line text-base font-medium text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3 pb-2">
              <Link href="/book" className={buttonClass("primary", "lg")}>
                Gratis SEO-audit aanvragen
              </Link>
              <Link href="/bedrijf-zoeken" className={buttonClass("secondary", "lg")}>
                Ik zoek een bedrijf
              </Link>
            </div>
          </nav>
        </Container>
      </div>
    </header>
  );
}
