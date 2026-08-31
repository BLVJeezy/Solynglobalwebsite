# Real data still needed

Specification §54 forbids inventing business facts, and §51 lists fake content
as a failure condition. Everywhere a real value was unavailable, the code holds
`null` or an empty array and the UI omits the fact rather than rendering a
placeholder. Nothing below is blocking a deploy — but each item is a real gap.

## 1. Company identity — `lib/site.ts` → `COMPANY`

Recovered from the live site's `ProfessionalService` JSON-LD and already in
place: email, phone, postal code (3700), locality (Tongeren), region, geo
coordinates, languages.

Still `null`:

| Field | Why it matters |
|---|---|
| `streetAddress` | Needed before a narrower `LocalBusiness` subtype can be claimed. The live site publishes locality-level only, so we preserved that. |
| `vatNumber` | Required on Belgian commercial terms. Referenced in `/terms`. |

**Do not guess these.** An invented address in `LocalBusiness` schema is a
Google policy violation, not just an inaccuracy.

## 2. Portfolio content — `lib/data/cases.ts`

The six client names (Belgomed BV, Riory BV, L'atelier 9, SheffTrades, LePlana,
MomentumOS) and their imagery are real — recovered from the live homepage.

Every `summary` is `null` and every `metrics` array is empty, because the
capture proves *that* they are clients but says nothing about what each company
does or what results were achieved. Fill these in only with figures the client
has confirmed and would stand behind publicly.

`url` is also `null` — add the live site URL per case when known.

## 3. Network metrics — `lib/site.ts` → `NETWORK_METRICS`

§30 requires these be computed from real data. The consumer network has no
connected businesses yet, so all four values are `null` and the site shows the
qualitative fallback instead:

> Een groeiend netwerk van lokale bedrijven doorheen Limburg.

`canPublishNetworkMetrics()` gates display behind `MIN_METRIC_SAMPLE` (50
qualified leads). Wire the real counts in when the data exists; the copy swaps
automatically.

The 24-hour response rate must be computed as
`leadsWithAtLeastOneResponseWithin24h / qualifiedLeadCount` — not estimated.

## 4. Lead persistence — `app/api/leads/route.ts`

`persistLead()` currently logs the lead id, service, postcode and urgency
server-side and returns 201. Validation, the entity shape and the consent
timestamps are all real; only the datastore write is missing.

Swap that one function body for a database write. Nothing else needs to change.
Note it deliberately does **not** log personal data (§50, minimum necessary).

## 5. Business roster and delivery — `lib/matching/score.ts`

The matching engine is implemented and tested against the `Business` interface,
but there are no `Business` records — that data does not exist yet, and was not
invented. `matchLead()` returns `[]` against an empty roster, which is the
honest V1 behaviour.

Still to build when providers exist:

- Business registration flow (`/leads` currently routes to `/contact`)
- Delivery channels: dashboard, email, WhatsApp (§27)
- Prepaid balance handling — `leadAccount.balance` is already in the interface
  and `isEligible()` already checks it (§28)

## 6. Legal review — `/privacy`, `/terms`

Both pages are written from scratch (§50 forbids copying LeadAngels' text) and
describe what the system genuinely does. **They have not been reviewed by a
lawyer.** Have a qualified adviser check them, and add the VAT and company
number once available.

## 7. Assets not in the capture

The live site references these; they were not in the archive and are not
currently served:

- `/og-image.png` (1200×630) — referenced by every page's Open Graph tags
- `/solyn-logo-192.png` — referenced by the manifest and apple-touch-icon
- `/manifest.json`

The logo is currently served from `/images/solyn-logo-a_z-gh_B.webp`, which was
in the capture. Add the missing files to `public/` to restore full parity.

## 8. The one unresolved migration risk

The route table was recovered from the production JavaScript bundle, so it is
the real router configuration rather than a guess. But it reflects **one build
of one page capture**. If routes were added after that build, they are not here.

Cross-check against a Google Search Console URL export before cutover. Any path
Search Console knows that is absent from `lib/seo/route-migration.ts` needs a
decision — it will 404 otherwise.
