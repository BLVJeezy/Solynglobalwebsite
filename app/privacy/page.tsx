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
 * §50 — Solyn needs its own privacy implementation; no third-party legal text
 * is copied. This states plainly what the lead flow actually does with data,
 * matching the behaviour implemented in lib/lead and app/api/leads.
 *
 * NOT LEGAL ADVICE: this describes the system's real data handling and must be
 * reviewed by a qualified adviser before it is relied upon. Items requiring
 * verified company data are listed in TODO_REAL_DATA.md.
 */
export const metadata: Metadata = buildMetadata({
  title: "Privacybeleid | Solyn Global",
  description:
    "Hoe Solyn Global omgaat met persoonsgegevens: welke gegevens we verzamelen, waarom, met wie ze gedeeld worden en welke rechten u heeft.",
  path: "/privacy",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Privacybeleid", path: "/privacy" },
];

export default function PrivacyPage() {
  return (
    <>
      <Section as="div" size="sm">
        <Container><Breadcrumbs crumbs={crumbs} /></Container>
      </Section>
      <Section as="div" size="sm" className="pt-0">
        <Container width="prose">
          <h1 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">Privacybeleid</h1>
          <p className="mt-4 text-sm text-ink-subtle">Laatst bijgewerkt op 30 augustus 2026.</p>

          <div className="mt-10">
            <Prose>
              <h2>Wie verwerkt uw gegevens?</h2>
              <p>
                {SITE.legalName}, gevestigd te {COMPANY.city}
                {COMPANY.postalCode ? ` ${COMPANY.postalCode}` : ""}, {COMPANY.region},{" "}
                {SITE.countryName}, is verantwoordelijk voor de verwerking van de gegevens die via
                deze website worden verzameld.
                {COMPANY.email ? (<> U bereikt ons via <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</>) : null}
              </p>

              <h2>Welke gegevens verzamelen we?</h2>
              <p>Wij verzamelen alleen wat nodig is om uw vraag te behandelen.</p>
              <ul>
                <li><strong>Bij een aanvraag via het aanvraagformulier:</strong> uw voornaam, e-mailadres, telefoonnummer, postcode en gemeente, de gekozen dienst, uw antwoorden op de dienstgebonden vragen en een eventuele omschrijving.</li>
                <li><strong>Bij contact per e-mail of telefoon:</strong> de gegevens die u zelf meedeelt.</li>
                <li><strong>Bij gebruik van de website:</strong> gegevens die via Google Tag Manager en de daaraan gekoppelde analysetools worden verzameld.</li>
              </ul>

              <h2>Waarom verwerken we deze gegevens?</h2>
              <ul>
                <li>Om uw aanvraag te kunnen behandelen en u in contact te brengen met geschikte bedrijven.</li>
                <li>Om te antwoorden op vragen die u ons stelt.</li>
                <li>Om de werking van de website te meten en te verbeteren.</li>
                <li>Om u informatie te sturen, uitsluitend indien u daar afzonderlijk toestemming voor gaf.</li>
              </ul>

              <h2>Met wie delen we uw gegevens?</h2>
              <p>
                <strong>Je aanvraag wordt alleen gedeeld met bedrijven die relevant zijn voor jouw
                vraag.</strong> Dat betekent: bedrijven die de gevraagde dienst aanbieden en die in
                uw regio werken. Wij verkopen uw gegevens niet aan derden en delen ze niet met
                partijen die buiten uw aanvraag staan.
              </p>
              <p>
                Voor de werking van de website en onze dienstverlening doen we een beroep op
                verwerkers zoals onze hostingprovider en analysetools. Zij verwerken gegevens
                uitsluitend in onze opdracht.
              </p>

              <h2>Hoe lang bewaren we uw gegevens?</h2>
              <p>
                Wij bewaren uw gegevens niet langer dan nodig voor het doel waarvoor ze verzameld
                zijn, of dan wettelijk vereist is. U kunt op elk moment vragen om verwijdering.
              </p>

              <h2>Welke rechten heeft u?</h2>
              <p>Onder de AVG heeft u het recht op inzage, correctie, verwijdering, beperking van de verwerking, overdraagbaarheid van uw gegevens, en het recht om bezwaar te maken. Gaf u toestemming, dan kunt u die op elk moment intrekken.</p>
              <p>
                {COMPANY.email ? (<>Om een van deze rechten uit te oefenen, mailt u naar <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</>) : null}{" "}
                U heeft daarnaast het recht een klacht in te dienen bij de Gegevensbeschermingsautoriteit.
              </p>

              <h2>Cookies en meten</h2>
              <p>
                Deze website gebruikt Google Tag Manager om websitegebruik te meten. Daarbij kunnen
                cookies geplaatst worden. U kunt cookies beheren of weigeren via de instellingen van
                uw browser.
              </p>

              <h2>Wijzigingen</h2>
              <p>
                Wij kunnen dit beleid aanpassen. De datum bovenaan geeft aan wanneer het voor het
                laatst gewijzigd werd. Zie ook onze{" "}
                <Link href="/terms">algemene voorwaarden</Link>.
              </p>
            </Prose>
          </div>
        </Container>
      </Section>
    </>
  );
}
