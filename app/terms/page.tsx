import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container, Prose, Section } from "@/components/ui/primitives";
import type { Crumb } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { COMPANY, SITE } from "@/lib/site";

/**
 * LEGACY ROUTE — KEEP (§5).
 *
 * NOT LEGAL ADVICE. This reflects the terms the business already states
 * publicly (no annual contracts, monthly cancellable, 7–14 day delivery) and
 * must be reviewed by a qualified adviser. Company number and VAT are missing
 * from the source data — see TODO_REAL_DATA.md.
 */
export const metadata: Metadata = buildMetadata({
  title: "Algemene voorwaarden | Solyn Global",
  description: "De algemene voorwaarden van Solyn Global voor websites, SEO-diensten en het bedrijvennetwerk.",
  path: "/terms",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Algemene voorwaarden", path: "/terms" },
];

export default function TermsPage() {
  return (
    <>
      <Section as="div" size="sm">
        <Container><Breadcrumbs crumbs={crumbs} /></Container>
      </Section>
      <Section as="div" size="sm" className="pt-0">
        <Container width="prose">
          <h1 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">Algemene voorwaarden</h1>
          <p className="mt-4 text-sm text-ink-subtle">Laatst bijgewerkt op 30 augustus 2026.</p>

          <div className="mt-10">
            <Prose>
              <h2>1. Toepassing</h2>
              <p>
                Deze voorwaarden gelden op alle offertes, opdrachten en overeenkomsten van{" "}
                {SITE.legalName}, gevestigd te {COMPANY.city}, {SITE.countryName}. Afwijkingen
                gelden alleen indien schriftelijk overeengekomen.
              </p>

              <h2>2. Offertes en prijzen</h2>
              <p>
                Offertes worden opgesteld na een intakegesprek of audit. De prijs die in de
                aanvaarde offerte staat, is de prijs die geldt: er worden geen kosten aangerekend
                die niet vooraf werden afgesproken. Werk dat buiten de overeengekomen scope valt,
                wordt vooraf besproken en apart geoffreerd.
              </p>

              <h2>3. Looptijd en opzegging</h2>
              <p>
                Wij werken zonder jaarcontracten. Terugkerende dienstverlening wordt maandelijks
                gefactureerd en is maandelijks opzegbaar. Opzegging gebeurt schriftelijk of per
                e-mail.
              </p>

              <h2>4. Oplevering en medewerking</h2>
              <p>
                De meeste websites worden opgeleverd binnen 7 tot 14 dagen na de kickoff. Die
                termijn is afhankelijk van de scope en van de tijdige aanlevering van teksten,
                beeldmateriaal en toegangen door de klant. Vertraging in aanlevering verschuift de
                opleverdatum navenant.
              </p>

              <h2>5. Resultaten van SEO</h2>
              <p>
                SEO is een inspanningsverbintenis, geen resultaatsverbintenis. Zoekmachines bepalen
                zelfstandig hun rangschikking. Wij verbinden ons ertoe de factoren aan te pakken
                waarop wij invloed hebben en daarover transparant te rapporteren. Wij garanderen
                geen specifieke posities.
              </p>

              <h2>6. Betaling</h2>
              <p>
                Facturen zijn betaalbaar binnen de op de factuur vermelde termijn. Bij laattijdige
                betaling kunnen de wettelijke interesten worden aangerekend.
              </p>

              <h2>7. Intellectuele eigendom</h2>
              <p>
                Na volledige betaling verkrijgt de klant de gebruiksrechten op het opgeleverde werk.
                Onderliggende componenten, frameworks en werkwijzen blijven eigendom van{" "}
                {SITE.legalName} of de betrokken licentiegevers.
              </p>

              <h2>8. Aansprakelijkheid</h2>
              <p>
                Onze aansprakelijkheid is beperkt tot het bedrag van de betrokken opdracht. Wij zijn
                niet aansprakelijk voor indirecte schade, gederfde winst of schade veroorzaakt door
                diensten van derden zoals hosting- of zoekmachinepartijen.
              </p>

              <h2>9. Het bedrijvennetwerk</h2>
              <p>
                Voor particulieren is het indienen van een aanvraag gratis en vrijblijvend. Solyn
                brengt aanvragers in contact met bedrijven die de gevraagde dienst in de betrokken
                regio aanbieden. Solyn is geen partij bij de overeenkomst die daarna tussen de
                aanvrager en het bedrijf ontstaat, en is niet aansprakelijk voor de uitvoering van
                het werk door dat bedrijf.
              </p>

              <h2>10. Toepasselijk recht</h2>
              <p>
                Op alle overeenkomsten is het Belgisch recht van toepassing. Geschillen worden
                voorgelegd aan de bevoegde rechtbanken van het gerechtelijk arrondissement waar{" "}
                {SITE.legalName} gevestigd is.
              </p>

              <p>Zie ook ons <Link href="/privacy">privacybeleid</Link>.</p>
            </Prose>
          </div>
        </Container>
      </Section>
    </>
  );
}
