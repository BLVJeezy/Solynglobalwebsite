/**
 * Company FAQ, preserved verbatim from the live site's FAQPage JSON-LD.
 *
 * These are real statements the business already makes publicly (delivery
 * window, no annual contracts, service region). They are rendered visibly on
 * the homepage, so the matching FAQPage schema represents visible content (§44).
 */
export const COMPANY_FAQ: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: "Wat doet Solyn Global?",
    a: "Solyn Global bouwt professionele websites en optimaliseert Google Bedrijfsprofielen voor KMO's en zelfstandigen in Limburg — met als doel hoger scoren op Google en meer lokale klanten.",
  },
  {
    q: "Hoe snel wordt een website opgeleverd?",
    a: "De meeste websites worden opgeleverd in 7 tot 14 dagen na de kickoff. De timing hangt af van de scope en de aanlevering van content.",
  },
  {
    q: "Werkt Solyn Global met jaarcontracten?",
    a: "Nee — wij werken zonder jaarcontracten. U betaalt maandelijks en kunt maandelijks opzeggen. We starten met een pilotperiode zodat u resultaat ziet voor u zich vastlegt.",
  },
  {
    q: "In welke regio's is Solyn Global actief?",
    a: "Wij zijn actief in heel Limburg — met focus op Tongeren, Bilzen, Hasselt, Hoeselt, Borgloon, Riemst en Sint-Truiden.",
  },
] as const;
