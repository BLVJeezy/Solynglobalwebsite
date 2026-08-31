/**
 * §11 — the knowledge layer.
 *
 * Informational search intent lives HERE, not on the commercial pages. This
 * keeps /seo-bureau focused on "SEO bureau" rather than diluting it with a
 * dozen educational targets (§7 invariant 3).
 */

export interface KnowledgeSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface KnowledgeArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  publishedAt: string;
  updatedAt: string;
  sections: KnowledgeSection[];
  /** Commercial page this article should funnel toward (§39). */
  relatedPath: string;
  relatedLabel: string;
}

export const KNOWLEDGE_ARTICLES: readonly KnowledgeArticle[] = [
  {
    slug: "wat-is-lokale-seo",
    title: "Wat is lokale SEO?",
    metaTitle: "Wat is lokale SEO? Uitleg voor lokale ondernemers | Solyn",
    metaDescription:
      "Lokale SEO bepaalt of je gevonden wordt door klanten uit je eigen regio. Uitleg over hoe het werkt, waarom nabijheid meetelt en waar je begint.",
    h1: "Wat is lokale SEO?",
    intro:
      "Lokale SEO is het geheel aan werk dat ervoor zorgt dat je bedrijf verschijnt wanneer iemand in jouw buurt zoekt naar wat jij aanbiedt. Het verschilt op een aantal punten wezenlijk van gewone SEO.",
    publishedAt: "2026-08-30",
    updatedAt: "2026-08-30",
    sections: [
      {
        heading: "Waarom lokale SEO anders werkt",
        paragraphs: [
          "Bij een gewone zoekopdracht rangschikt Google vooral op relevantie en autoriteit. Bij een zoekopdracht met een lokale intentie komt daar een derde factor bij: afstand.",
          "Dat betekent dat je niet één positie hebt, maar een positie die verschilt per locatie van de zoeker. Iemand die in het centrum zoekt krijgt andere resultaten dan iemand drie gemeenten verder.",
        ],
      },
      {
        heading: "De drie factoren waar Google op let",
        paragraphs: ["Google beschrijft zelf drie hoofdfactoren voor lokale resultaten."],
        list: [
          "Relevantie — hoe goed past jouw bedrijf bij wat er gezocht wordt?",
          "Afstand — hoe ver ben je van de zoeker of van de opgegeven plaats?",
          "Bekendheid — hoe bekend is je bedrijf, online en offline?",
        ],
      },
      {
        heading: "Waar je begint",
        paragraphs: [
          "Voor de meeste lokale bedrijven zit de grootste winst niet in de website, maar in het Google Bedrijfsprofiel. Een profiel dat volledig is ingevuld, correct is gecategoriseerd en actief wordt onderhouden, presteert vaak beter dan een profiel dat jaren stilstaat.",
          "Daarnaast helpt het als je website duidelijk maakt welke diensten je in welke regio aanbiedt. Niet door tientallen bijna identieke pagina's te maken, maar door per relevante dienst en regio één pagina te hebben die echt iets zegt.",
        ],
      },
      {
        heading: "Wat lokale SEO niet is",
        paragraphs: [
          "Lokale SEO is geen kwestie van je gemeentenaam zo vaak mogelijk herhalen. Het is ook geen kwestie van honderden pagina's aanmaken voor gemeenten waar je nooit komt — Google herkent dat patroon en beloont het niet.",
        ],
      },
    ],
    relatedPath: "/seo-bureau",
    relatedLabel: "Onze SEO-aanpak",
  },
  {
    slug: "google-bedrijfsprofiel-optimaliseren",
    title: "Google Bedrijfsprofiel optimaliseren",
    metaTitle: "Google Bedrijfsprofiel optimaliseren: praktische gids | Solyn",
    metaDescription:
      "Je Google Bedrijfsprofiel bepaalt of je in de kaartresultaten verschijnt. Praktische stappen om je profiel volledig en correct in te richten.",
    h1: "Je Google Bedrijfsprofiel optimaliseren",
    intro:
      "Voor veel lokale bedrijven is het Google Bedrijfsprofiel het eerste — en soms enige — wat een potentiële klant ziet. Toch staat het bij de meeste bedrijven half ingevuld.",
    publishedAt: "2026-08-30",
    updatedAt: "2026-08-30",
    sections: [
      {
        heading: "Begin bij volledigheid",
        paragraphs: [
          "Google beloont profielen die compleet zijn. Dat klinkt banaal, maar in de praktijk ontbreken bij de meeste bedrijven meerdere velden.",
        ],
        list: [
          "De juiste hoofdcategorie, en relevante subcategorieën",
          "Openingsuren, inclusief afwijkende uren op feestdagen",
          "Een beschrijving die zegt wat je doet, niet wat je waarden zijn",
          "Diensten of producten, apart ingevuld",
          "Recente foto's van het werk, het pand en het team",
        ],
      },
      {
        heading: "De categorie is de belangrijkste keuze",
        paragraphs: [
          "Je hoofdcategorie bepaalt in belangrijke mate voor welke zoekopdrachten je überhaupt in aanmerking komt. Een te brede of net verkeerde categorie kost meer zichtbaarheid dan welke andere fout ook.",
          "Kijk naar welke categorie de best presterende concurrenten in jouw gemeente gebruiken. Dat is doorgaans een betere gids dan je eigen intuïtie.",
        ],
      },
      {
        heading: "Consistentie met je website",
        paragraphs: [
          "Naam, adres en telefoonnummer moeten overal identiek zijn: op je profiel, op je website en op andere vermeldingen. Verschillen daarin maken het voor Google moeilijker om te bevestigen dat het over hetzelfde bedrijf gaat.",
        ],
      },
      {
        heading: "Reviews",
        paragraphs: [
          "Reviews wegen mee, en reageren op reviews ook. Vraag klanten er actief om na een afgerond project — op een manier die niet aanvoelt als een verplichting.",
        ],
      },
    ],
    relatedPath: "/seo-bureau",
    relatedLabel: "Hulp bij lokale SEO",
  },
  {
    slug: "website-niet-zichtbaar-google",
    title: "Waarom is mijn website niet zichtbaar in Google?",
    metaTitle: "Website niet zichtbaar in Google? De 7 meest voorkomende oorzaken | Solyn",
    metaDescription:
      "Je website staat online maar duikt niet op in Google. De meest voorkomende technische en inhoudelijke oorzaken, en hoe je ze zelf controleert.",
    h1: "Waarom is mijn website niet zichtbaar in Google?",
    intro:
      "Je site staat online, ziet er goed uit, en toch vind je hem niet terug in Google. In de meeste gevallen ligt de oorzaak in een handvol technische of inhoudelijke problemen.",
    publishedAt: "2026-08-30",
    updatedAt: "2026-08-30",
    sections: [
      {
        heading: "1. De site is nog niet geïndexeerd",
        paragraphs: [
          "Online staan en geïndexeerd zijn is niet hetzelfde. Zoek op `site:jouwdomein.be` in Google. Krijg je geen resultaten, dan kent Google je pagina's nog niet.",
        ],
      },
      {
        heading: "2. De pagina's staan op noindex",
        paragraphs: [
          "Een veelvoorkomende fout: de noindex-instelling die tijdens de bouw werd gezet, wordt bij de lancering vergeten. De pagina is dan bewust uitgesloten van de index.",
        ],
      },
      {
        heading: "3. Er is geen sitemap of die klopt niet",
        paragraphs: [
          "Een sitemap helpt Google je pagina's te vinden. Staan er redirects of pagina's met noindex in, dan werkt hij tegen je in plaats van voor je.",
        ],
      },
      {
        heading: "4. De content zegt niet waar je voor staat",
        paragraphs: [
          "Als je pagina's nergens de combinatie dienst plus regio benoemen, is het voor Google moeilijk te bepalen bij welke zoekopdrachten je hoort.",
        ],
      },
      {
        heading: "5. De site is te traag",
        paragraphs: [
          "Snelheid is een rangschikkingsfactor, maar belangrijker nog: een trage site verliest bezoekers voor ze de pagina gezien hebben.",
        ],
      },
      {
        heading: "6. Er zijn geen interne links",
        paragraphs: [
          "Pagina's waar niets naar linkt zijn moeilijk vindbaar en krijgen weinig gewicht. Elke belangrijke pagina hoort bereikbaar te zijn via gewone links.",
        ],
      },
      {
        heading: "7. Het is gewoon nog te vroeg",
        paragraphs: [
          "Een nieuwe site heeft tijd nodig. Voor concurrentiële zoekopdrachten praat je over maanden, niet over dagen.",
        ],
      },
      {
        heading: "Hoe je dit zelf controleert",
        paragraphs: [
          "Google Search Console is gratis en geeft je rechtstreeks antwoord op de meeste van deze vragen: welke pagina's zijn geïndexeerd, welke niet, en waarom niet.",
        ],
      },
    ],
    relatedPath: "/seo-bureau",
    relatedLabel: "Vraag een gratis SEO-audit aan",
  },
] as const;

export function getArticle(slug: string): KnowledgeArticle | undefined {
  return KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
}
