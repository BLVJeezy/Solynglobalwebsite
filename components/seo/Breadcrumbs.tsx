import Link from "next/link";
import type { Crumb } from "@/lib/seo/jsonld";

/**
 * §40 — visible, semantic breadcrumbs using real anchors. The matching
 * BreadcrumbList JSON-LD is emitted by the page from the same array, so the
 * markup and the structured data can never drift apart.
 */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  if (crumbs.length <= 1) return null;
  const last = crumbs.length - 1;

  return (
    <nav aria-label="Kruimelpad" className="text-sm">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-ink-subtle">
        {crumbs.map((crumb, i) => (
          <li key={crumb.path} className="flex items-center gap-2">
            {i === last ? (
              <span aria-current="page" className="text-ink-muted">
                {crumb.name}
              </span>
            ) : (
              <>
                {/* §47 — py-1 lifts the hit area past the 24px WCAG minimum. */}
                <Link
                  href={crumb.path}
                  className="inline-block py-1 underline-offset-2 hover:text-accent hover:underline"
                >
                  {crumb.name}
                </Link>
                <span aria-hidden="true" className="text-line-strong">
                  /
                </span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
