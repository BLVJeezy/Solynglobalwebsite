/**
 * Portfolio entries recovered from the live site: the client names shown in the
 * homepage case section and the matching image assets.
 *
 * §54 / §51 — deliberately NO invented results, percentages, testimonials or
 * sector descriptions. The live capture proves these are Solyn clients and
 * provides their imagery; it does not state what each company does or what
 * results were achieved. Inventing either would be fabricated content.
 *
 * `summary` and `metrics` are typed and empty, ready for real values. The UI
 * renders them only when present.
 */

export interface CaseStudy {
  id: string;
  name: string;
  image: string;
  /** Real, verifiable description. Null until confirmed by the business. */
  summary: string | null;
  /** Real measured outcomes only. Never estimates. */
  metrics: Array<{ label: string; value: string }>;
  /** Public URL of the delivered site, when known. */
  url: string | null;
}

export const CASES: readonly CaseStudy[] = [
  {
    id: "belgomed",
    name: "Belgomed BV",
    image: "/images/showcase-belgomed-DjAtOaDk.webp",
    summary: null,
    metrics: [],
    url: null,
  },
  {
    id: "riory",
    name: "Riory BV",
    image: "/images/portfolio-riory-1-D1kcOzEA.webp",
    summary: null,
    metrics: [],
    url: null,
  },
  {
    id: "atelier9",
    name: "L'atelier 9",
    image: "/images/showcase-atelier9-DgKa5TTF.webp",
    summary: null,
    metrics: [],
    url: null,
  },
  {
    id: "shefftrades",
    name: "SheffTrades",
    image: "/images/portfolio-shefftrades-BL0IY4xW.webp",
    summary: null,
    metrics: [],
    url: null,
  },
  {
    id: "leplana",
    name: "LePlana",
    image: "/images/portfolio-leplana-DDwFgipk.webp",
    summary: null,
    metrics: [],
    url: null,
  },
  {
    id: "momentumos",
    name: "MomentumOS",
    image: "/images/portfolio-momentumos-1-CVYqVKBa.webp",
    summary: null,
    metrics: [],
    url: null,
  },
] as const;

export function featuredCases(limit = 3): CaseStudy[] {
  return [...CASES].slice(0, limit);
}
