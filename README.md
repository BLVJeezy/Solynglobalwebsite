# Solyn Global

SEO and webdesign for SMEs in Limburg, plus the foundation for a two-sided
local-service matching platform.

Built to the *Engineering / Product / SEO Execution Specification v1.0*. The
governing constraint is that this is a **migration of an existing SEO asset**,
not a redesign: every URL that ranks today still resolves, with its ranking
content intact.

## Stack

| | |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript, `strict` + `noUncheckedIndexedAccess` |
| Styling | Tailwind, tokens only (`tailwind.config.ts`) |
| Rendering | Static by default; only the request flow and lead API are dynamic |
| Validation | Zod |
| Analytics | Google Tag Manager, container `GTM-NCWXC847` (preserved from production) |

## Commands

```bash
npm run dev           # development
npm run build         # production build
npm run typecheck     # tsc --noEmit
npm run lint          # eslint
npm run audit:routes  # enforce the migration contract
npm run verify        # all of the above, in order
```

`npm run verify` is the gate. It must pass before any deploy.

## The migration contract

`lib/seo/route-migration.ts` is the single source of truth for what happens to
every URL. It was **reverse-engineered from the production React Router table**
inside the live site's shipped bundle — not copied from the specification.

That distinction mattered: the spec's §6 listed 18 routes, but production serves
**43**. The §6 list turned out to be the site's footer navigation. 24 live
routes were absent from it, including the entire non-Limburg webdesign cluster
(Antwerpen, Gent, Leuven, Mechelen, Luik, Namen, België), plus
`/webdesign-hoeselt`, `/webdesign-limburg`, `/webdesign-bureau` and
`/showcase`. A spec-driven rebuild would have deleted all of them silently.

| Decision | Count |
|---|---|
| KEEP | 40 |
| REDIRECT_301 | 2 |
| REMOVE | 1 |

The two redirects are not new decisions — `/about` and `/pricing` already
redirect in production, but as *client-side* React Router navigations that a
crawler never sees. They are promoted to real server-side 301s.

The single REMOVE is `/debug-test`, developer scaffolding left in production.

### Duplicates that already existed

Production renders the same component at two paths in three places. Rather than
301'ing one away (discarding whatever equity it holds), both keep returning 200
and the secondary declares the primary as canonical, and is excluded from the
sitemap:

- `/showcase` ← canonical for `/realisaties`
- `/book` ← canonical for `/apply` (and `/pricing` 301s to `/apply`)
- `/thank-you` ← canonical for `/bedankt`

## Preserved SEO content

`lib/data/legacy-cities.json` holds the real `h1`, `metaTitle`,
`metaDescription`, `intro`, `localContext`, `nearbyTowns` and per-city FAQ for
all 16 webdesign city pages, extracted from the production bundle. This is the
text Google has already crawled and ranked. It is data, not decoration — the
pages are redesigned, the content is not rewritten.

## Doorway page prevention

`lib/data/publication.ts` is the gate. A service/location page exists **only**
if the pair is explicitly listed there. Both dynamic routes set
`dynamicParams = false`, so any other combination is a hard 404 rather than a
thin auto-generated page.

The initial published set is **10 services × Tongeren only** — the Level 1 city
and the real Google Business Profile location. Expansion is a matter of adding
entries to that list as genuine provider coverage appears; the pages, sitemap,
breadcrumbs and internal links all follow automatically.

## No invented facts

Per §54, every unknown business fact is `null` and omitted from the UI rather
than filled with a placeholder. That covers the street address, VAT number, all
case-study results and every network metric. See **TODO_REAL_DATA.md** for the
complete list and why each one is empty.

## Layout

```
app/                    routes (43 legacy + new surfaces + 2 dynamic segments)
components/
  ui/primitives.tsx     the entire design system
  pages/                shared page templates
  lead/RequestFlow.tsx  the multistep state machine
  seo/                  JsonLd, Breadcrumbs
lib/
  site.ts               company facts, GTM id, network metrics
  data/                 services, categories, locations, questions, publication
  seo/                  route migration, metadata, JSON-LD builders
  lead/                 Lead entity, Zod schema, form state machine
  matching/score.ts     matching engine
scripts/audit-routes.ts build-time enforcement of the migration contract
```
