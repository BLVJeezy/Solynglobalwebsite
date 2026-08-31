import type { ServiceCategoryId } from "./categories";

/**
 * §18 — services are records, not components. Page behaviour is never branched
 * per service; every service page is the same template reading this data.
 */

export interface ServiceTask {
  label: string;
  detail: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  id: string;
  slug: string;
  categoryId: ServiceCategoryId;
  /** Display name, lowercase noun as used mid-sentence. */
  name: string;
  /** Capitalised form for headings. */
  displayName: string;
  /** Plural, for "… in Tongeren en omgeving". */
  plural: string;
  /** §19 — search must tolerate synonyms and common misspellings. */
  synonyms: string[];
  active: boolean;
  /** §33 — publishing is intentional. Controls the /{slug} hub page. */
  seoEnabled: boolean;
  /** Whether same-day urgency is a real option for this trade (§23). */
  allowsSameDayUrgency: boolean;
  /** One-sentence definition of scope. */
  summary: string;
  /** What the customer can actually request. Real, specific, per-service. */
  tasks: ServiceTask[];
  /** What genuinely drives the price. Honest, no invented numbers. */
  priceFactors: string[];
  /** Service-specific questions the customer should expect. */
  faq: ServiceFaq[];
  order: number;
}

export const SERVICES: readonly Service[] = [
  {
    id: "loodgieter",
    slug: "loodgieter",
    categoryId: "home-renovation",
    name: "loodgieter",
    displayName: "Loodgieter",
    plural: "loodgieters",
    synonyms: ["sanitair", "sanitair installateur", "lekkage", "waterlek", "leiding", "kraan", "boiler", "plombier", "loodgieterij"],
    active: true,
    seoEnabled: true,
    allowsSameDayUrgency: true,
    summary:
      "Een loodgieter installeert en herstelt alles wat met water- en afvoerleidingen te maken heeft: van een lekkende kraan tot een volledige badkamerinstallatie.",
    tasks: [
      { label: "Lekkage opsporen en herstellen", detail: "Een vochtplek, een tikkende watermeter of een druppelende leiding achter de muur." },
      { label: "Kranen en sanitair vervangen", detail: "Keukenkraan, douchekraan, toilet, wastafel of een volledige sanitaire set." },
      { label: "Boiler of doorstromer", detail: "Plaatsing, vervanging of herstelling van een elektrische boiler of gasdoorstromer." },
      { label: "Badkamer installeren", detail: "De volledige sanitaire ruwbouw en afwerking bij een nieuwe of vernieuwde badkamer." },
      { label: "Leidingwerk aanpassen", detail: "Leidingen verleggen of uitbreiden bij een verbouwing of nieuwe keuken." },
      { label: "Vorstschade", detail: "Gesprongen leidingen na vorst, inclusief het droogleggen van de installatie." },
    ],
    priceFactors: [
      "Of het om een dringende interventie gaat of om ingepland werk",
      "De bereikbaarheid van de leiding — zichtbaar, ingebouwd of onder de vloer",
      "Of er breek- en herstelwerk bij komt kijken",
      "Of materialen door jou of door de vakman geleverd worden",
    ],
    faq: [
      {
        q: "Wat doe ik bij een acuut waterlek?",
        a: "Sluit eerst de hoofdkraan af — die zit meestal bij de watermeter. Daarna kun je je aanvraag indienen met urgentie 'vandaag'. Zo zien loodgieters meteen dat het dringend is.",
      },
      {
        q: "Komt een loodgieter ook 's avonds of in het weekend?",
        a: "Sommige loodgieters werken met een wachtdienst, andere niet. Geef je urgentie eerlijk aan in je aanvraag, dan reageren alleen de vakmensen die op dat moment beschikbaar zijn.",
      },
      {
        q: "Moet ik zelf materiaal aankopen?",
        a: "Dat hoeft niet. De meeste loodgieters leveren het materiaal mee. Heb je al een specifieke kraan of douche gekocht, vermeld dat dan in je aanvraag.",
      },
    ],
    order: 1,
  },
  {
    id: "elektricien",
    slug: "elektricien",
    categoryId: "home-renovation",
    name: "elektricien",
    displayName: "Elektricien",
    plural: "elektriciens",
    synonyms: ["elektriciteit", "elektriciteitswerken", "zekeringkast", "stopcontact", "keuring", "electricien", "elektrieker", "domotica"],
    active: true,
    seoEnabled: true,
    allowsSameDayUrgency: true,
    summary:
      "Een elektricien installeert, herstelt en keurt elektrische installaties — van één extra stopcontact tot een volledige herbekabeling met conforme zekeringkast.",
    tasks: [
      { label: "Stopcontacten en schakelaars", detail: "Bijplaatsen, verplaatsen of vervangen, binnen of buiten." },
      { label: "Zekeringkast vernieuwen", detail: "Een oude kast vervangen door een conforme kast met differentieelschakelaars." },
      { label: "Keuring en conformiteit", detail: "Je installatie in orde brengen voor de verplichte keuring bij verkoop of renovatie." },
      { label: "Verlichting plaatsen", detail: "Inbouwspots, buitenverlichting of een lichtpunt bijmaken." },
      { label: "Herbekabeling", detail: "Volledige vernieuwing van de bekabeling bij een oudere woning." },
      { label: "Laadpaal en domotica", detail: "Een laadpunt voor een elektrische wagen of een gestuurde installatie." },
    ],
    priceFactors: [
      "Of er in bestaande muren gefreesd moet worden of in ruwbouw gewerkt wordt",
      "De leeftijd en staat van de bestaande installatie",
      "Het aantal kringen en punten dat bijkomt",
      "Of een keuringsattest deel uitmaakt van de opdracht",
    ],
    faq: [
      {
        q: "Mijn installatie is afgekeurd. Wat nu?",
        a: "Voeg het keuringsverslag toe aan je aanvraag. Elektriciens kunnen dan meteen inschatten welke inbreuken hersteld moeten worden en wat dat realistisch kost.",
      },
      {
        q: "Is een keuring verplicht?",
        a: "Ja, bij de verkoop van een woning en bij een nieuwe of grondig gewijzigde installatie. De keuring zelf gebeurt door een erkend keuringsorganisme, niet door de elektricien.",
      },
      {
        q: "Kan een elektricien een laadpaal plaatsen?",
        a: "Veel elektriciens doen dat, maar niet allemaal. Vermeld het expliciet in je aanvraag zodat je alleen reacties krijgt van vakmensen die dit uitvoeren.",
      },
    ],
    order: 2,
  },
  {
    id: "dakwerker",
    slug: "dakwerker",
    categoryId: "home-renovation",
    name: "dakwerker",
    displayName: "Dakwerker",
    plural: "dakwerkers",
    synonyms: ["dak", "dakwerken", "daklek", "pannen", "dakgoot", "roofing", "plat dak", "hellend dak", "dakisolatie", "schaliedekker"],
    active: true,
    seoEnabled: true,
    allowsSameDayUrgency: true,
    summary:
      "Een dakwerker herstelt, vernieuwt en isoleert daken — hellende daken met pannen of leien, en platte daken met roofing of EPDM.",
    tasks: [
      { label: "Daklek opsporen en dichten", detail: "Een vochtplek op het plafond of water dat binnendringt bij regen." },
      { label: "Pannen of leien vervangen", detail: "Losse, gebroken of weggewaaide pannen na storm." },
      { label: "Plat dak vernieuwen", detail: "Nieuwe roofing of EPDM op een garage, aanbouw of terras." },
      { label: "Dakgoten en afvoer", detail: "Herstellen, vervangen of reinigen van goten en regenpijpen." },
      { label: "Dakisolatie", detail: "Isoleren langs binnen of buiten, vaak samen met een renovatie." },
      { label: "Volledige dakrenovatie", detail: "Nieuw dakgebint, onderdak, isolatie en dakbedekking." },
    ],
    priceFactors: [
      "De oppervlakte en de helling van het dak",
      "Of er een stelling of hoogtewerker nodig is",
      "De staat van het onderliggende houtwerk",
      "Of isolatie deel uitmaakt van de opdracht",
    ],
    faq: [
      {
        q: "Mijn dak lekt na storm. Is dat dringend?",
        a: "Ja. Water dat binnendringt beschadigt isolatie en houtwerk snel. Geef 'vandaag' of 'zo snel mogelijk' op als urgentie en beschrijf waar het water binnenkomt.",
      },
      {
        q: "Kan een dakwerker het dak eerst komen bekijken?",
        a: "Bij dakwerken is een plaatsbezoek bijna altijd nodig voor een correcte prijs. Foto's van binnen én buiten in je aanvraag versnellen dat gesprek aanzienlijk.",
      },
      {
        q: "Is dakisolatie verplicht?",
        a: "Voor hellende daken van bestaande woningen geldt in Vlaanderen een isolatienorm. Vermeld in je aanvraag of het dak al geïsoleerd is.",
      },
    ],
    order: 3,
  },
  {
    id: "schilder",
    slug: "schilder",
    categoryId: "home-renovation",
    name: "schilder",
    displayName: "Schilder",
    plural: "schilders",
    synonyms: ["schilderwerken", "schilderen", "verf", "behang", "buitenschilderwerk", "binnenschilderwerk", "plafond schilderen"],
    active: true,
    seoEnabled: true,
    allowsSameDayUrgency: false,
    summary:
      "Een schilder verzorgt binnen- en buitenschilderwerk, van het voorbereiden en plamuren van de ondergrond tot de afwerklaag en het behangwerk.",
    tasks: [
      { label: "Binnenschilderwerk", detail: "Muren, plafonds, deuren en plinten in een of meerdere ruimtes." },
      { label: "Buitenschilderwerk", detail: "Ramen, deuren, gevelhout en dakranden." },
      { label: "Behangen", detail: "Plaatsen van behang of glasvezelweefsel, inclusief het verwijderen van het oude." },
      { label: "Plamuren en voorbereiden", detail: "Gaten en barsten wegwerken tot een egale ondergrond." },
      { label: "Gevel schilderen", detail: "Gevelverf of siliconenverf op pleisterwerk of metselwerk." },
    ],
    priceFactors: [
      "De te schilderen oppervlakte en het aantal lagen",
      "De staat van de ondergrond en de nodige voorbereiding",
      "Of er op hoogte of vanaf een stelling gewerkt wordt",
      "Of de ruimte leeg is of ingericht blijft",
    ],
    faq: [
      {
        q: "Moet ik de ruimte leegmaken?",
        a: "Hoe leger de ruimte, hoe sneller en goedkoper het werk. De meeste schilders kunnen rond meubilair werken, maar reken dan op extra afdek- en verplaatstijd.",
      },
      {
        q: "Wanneer kan buitenschilderwerk gebeuren?",
        a: "Buitenschilderwerk vraagt droog weer en temperaturen boven een graad of tien. In de praktijk loopt het seizoen van het voorjaar tot in de herfst.",
      },
    ],
    order: 4,
  },
  {
    id: "tuinwerken",
    slug: "tuinaanleg",
    categoryId: "home-renovation",
    name: "tuinaannemer",
    displayName: "Tuinaanleg",
    plural: "tuinaannemers",
    synonyms: ["tuin", "tuinman", "tuinaannemer", "hovenier", "tuinonderhoud", "haag scheren", "gras", "terras aanleggen", "oprit"],
    active: true,
    seoEnabled: true,
    allowsSameDayUrgency: false,
    summary:
      "Een tuinaannemer legt tuinen aan en onderhoudt ze: van het scheren van een haag tot een volledige heraanleg met terras, gazon en beplanting.",
    tasks: [
      { label: "Tuinonderhoud", detail: "Hagen scheren, snoeien, onkruid en seizoensonderhoud." },
      { label: "Gazon aanleggen", detail: "Inzaaien of graszoden leggen, inclusief grondvoorbereiding." },
      { label: "Terras aanleggen", detail: "Klinkers, keramische tegels of houten terras met de nodige fundering." },
      { label: "Oprit en verharding", detail: "Klinkerwerk, waterdoorlatende verharding of dolomiet." },
      { label: "Beplanting", detail: "Borders, hagen en bomen, aangepast aan de bodem en de oriëntatie." },
      { label: "Afsluiting plaatsen", detail: "Draadafsluiting, houten schutting of gaas met poort." },
    ],
    priceFactors: [
      "De oppervlakte van de tuin of het terras",
      "De bereikbaarheid voor machines en de afvoer van grond",
      "De keuze van materialen en beplanting",
      "Of het om eenmalig werk of terugkerend onderhoud gaat",
    ],
    faq: [
      {
        q: "Is onderhoud ook mogelijk als abonnement?",
        a: "Veel tuinaannemers werken met een vast onderhoudsschema per seizoen. Geef in je aanvraag aan of je eenmalig of terugkerend werk zoekt.",
      },
      {
        q: "Wie voert de grond af?",
        a: "Bij een heraanleg komt er meestal grond vrij. Spreek vooraf af of de afvoer in de prijs zit — dat scheelt vaak aanzienlijk.",
      },
    ],
    order: 5,
  },
  {
    id: "ontstoppingsdienst",
    slug: "ontstoppingsdienst",
    categoryId: "urgent-services",
    name: "ontstoppingsdienst",
    displayName: "Ontstoppingsdienst",
    plural: "ontstoppingsdiensten",
    synonyms: ["ontstoppen", "verstopping", "riool", "riolering", "afvoer verstopt", "wc verstopt", "ruimingsdienst", "camera-inspectie"],
    active: true,
    seoEnabled: true,
    allowsSameDayUrgency: true,
    summary:
      "Een ontstoppingsdienst maakt verstopte afvoeren en rioleringen weer vrij, en spoort met camera-inspectie op waar het probleem precies zit.",
    tasks: [
      { label: "Verstopt toilet of afvoer", detail: "Een wc, douche of gootsteen die niet meer wegloopt." },
      { label: "Riolering ontstoppen", detail: "De hoofdafvoer tussen woning en straatriool." },
      { label: "Camera-inspectie", detail: "In beeld brengen waar de breuk, wortelingroei of verzakking zit." },
      { label: "Reinigen met hogedruk", detail: "Vetaanslag en aanslag verwijderen uit leidingen." },
      { label: "Regenwaterafvoer", detail: "Verstopte regenpijpen, straatkolken en infiltratieputten." },
    ],
    priceFactors: [
      "Of de interventie dringend is of ingepland kan worden",
      "De lengte en bereikbaarheid van de leiding",
      "Of er camera-inspectie bij nodig is",
      "Of de oorzaak structureel is en herstel vraagt",
    ],
    faq: [
      {
        q: "Hoe snel kan iemand langskomen?",
        a: "Verstoppingen zijn typisch werk met een korte doorlooptijd. Kies urgentie 'vandaag' als het water niet meer wegloopt — dan zie je meteen wie beschikbaar is.",
      },
      {
        q: "Wat als de leiding gebroken blijkt?",
        a: "Dan is ontstoppen alleen een tijdelijke oplossing. Een camera-inspectie toont de oorzaak, waarna je een aparte aanvraag voor het herstel kunt indienen.",
      },
    ],
    order: 6,
  },
  {
    id: "schoonmaak",
    slug: "schoonmaak",
    categoryId: "cleaning",
    name: "schoonmaakbedrijf",
    displayName: "Schoonmaak",
    plural: "schoonmaakbedrijven",
    synonyms: ["poetsen", "poetshulp", "kuisen", "schoonmaken", "opkuis", "eindeschoonmaak", "ramen wassen", "glazenwasser", "kantoorschoonmaak"],
    active: true,
    seoEnabled: true,
    allowsSameDayUrgency: false,
    summary:
      "Een schoonmaakbedrijf verzorgt eenmalige of terugkerende schoonmaak van woningen, kantoren en handelspanden, inclusief glaswerk en opleveringsschoonmaak.",
    tasks: [
      { label: "Kantoorschoonmaak", detail: "Terugkerend onderhoud van kantoren en praktijkruimtes." },
      { label: "Opleveringsschoonmaak", detail: "Grondige schoonmaak na een verhuizing of verbouwing." },
      { label: "Ramen wassen", detail: "Binnen en buiten, ook op hoogte." },
      { label: "Dieptereiniging", detail: "Eenmalige grote beurt van keuken, sanitair en vloeren." },
      { label: "Gemeenschappelijke delen", detail: "Trappenhallen en inkomhallen van appartementsgebouwen." },
    ],
    priceFactors: [
      "De oppervlakte en het aantal ruimtes",
      "De frequentie — eenmalig of volgens een vast schema",
      "Of producten en materiaal geleverd worden",
      "Of er op hoogte of met specifieke apparatuur gewerkt wordt",
    ],
    faq: [
      {
        q: "Werken schoonmaakbedrijven met dienstencheques?",
        a: "Sommige wel, andere werken uitsluitend zakelijk. Vermeld in je aanvraag of je met dienstencheques wil betalen, dan krijg je gerichte reacties.",
      },
      {
        q: "Kan ik een vaste dag afspreken?",
        a: "Bij terugkerend onderhoud is een vast moment gebruikelijk. Geef je voorkeur mee in je aanvraag.",
      },
    ],
    order: 7,
  },
  {
    id: "garage",
    slug: "garage",
    categoryId: "automotive",
    name: "garage",
    displayName: "Garage",
    plural: "garages",
    synonyms: ["autogarage", "auto herstellen", "onderhoud auto", "grote beurt", "remmen", "distributieriem", "autokeuring", "mecanicien"],
    active: true,
    seoEnabled: true,
    allowsSameDayUrgency: true,
    summary:
      "Een garage voert onderhoud en herstellingen uit aan personenwagens: van een olieverversing en remmen tot voorbereiding op de autokeuring.",
    tasks: [
      { label: "Onderhoudsbeurt", detail: "Kleine of grote beurt volgens het onderhoudsschema van de constructeur." },
      { label: "Remmen en schijven", detail: "Vervangen van remblokken, schijven of remvloeistof." },
      { label: "Distributieriem", detail: "Vervanging volgens interval of kilometerstand." },
      { label: "Keuring voorbereiden", detail: "Nazicht en herstel vóór of na een afkeuring." },
      { label: "Diagnose", detail: "Uitlezen van foutcodes bij een motorstoringslampje." },
      { label: "Airco onderhoud", detail: "Bijvullen, ontsmetten of herstellen van de airco." },
    ],
    priceFactors: [
      "Merk, model en bouwjaar van de wagen",
      "Of originele of gelijkwaardige onderdelen gebruikt worden",
      "De arbeidsduur van de specifieke ingreep",
      "Of er eerst een diagnose nodig is",
    ],
    faq: [
      {
        q: "Vervalt mijn waarborg bij een vrije garage?",
        a: "Nee. Binnen de EU behoud je je fabriekswaarborg zolang het onderhoud volgens voorschrift gebeurt en correct geregistreerd wordt.",
      },
      {
        q: "Mijn wagen is afgekeurd. Wat zet ik in mijn aanvraag?",
        a: "Voeg het keuringsbewijs toe of neem de opmerkingen letterlijk over. Garages kunnen dan meteen inschatten wat er moet gebeuren.",
      },
    ],
    order: 8,
  },
  {
    id: "car-detailing",
    slug: "car-detailing",
    categoryId: "automotive",
    name: "car detailing specialist",
    displayName: "Car detailing",
    plural: "car detailing specialisten",
    synonyms: ["detailing", "auto poetsen", "polijsten", "keramische coating", "interieurreiniging", "autopoetsbedrijf", "wax"],
    active: true,
    seoEnabled: true,
    allowsSameDayUrgency: false,
    summary:
      "Car detailing gaat verder dan wassen: lakcorrectie, polijsten, beschermende coatings en een grondige reiniging van het interieur.",
    tasks: [
      { label: "Exterieur detailing", detail: "Grondige handwas, klei-behandeling en ontijzering van de lak." },
      { label: "Lakcorrectie", detail: "Polijsten om krassen en swirls uit de lak te halen." },
      { label: "Keramische coating", detail: "Langdurige bescherming van de lak." },
      { label: "Interieurreiniging", detail: "Dieptereiniging van bekleding, hemel en kunststof." },
      { label: "Lederbehandeling", detail: "Reinigen en voeden van lederen bekleding." },
      { label: "Voorbereiding voor verkoop", detail: "De wagen presentatieklaar maken." },
    ],
    priceFactors: [
      "De grootte van de wagen en de staat van de lak",
      "Het aantal polijststappen dat nodig is",
      "Het type coating en de gewenste standtijd",
      "Of interieur, exterieur of beide behandeld worden",
    ],
    faq: [
      {
        q: "Hoe lang duurt een detailing?",
        a: "Een grondige behandeling met lakcorrectie neemt vaak één tot meerdere dagen in beslag. Een interieurbeurt is doorgaans op een halve dag klaar.",
      },
      {
        q: "Is een keramische coating de moeite waard?",
        a: "Ze maakt de wagen makkelijker schoon te houden en beschermt de lak. Vraag altijd naar de verwachte standtijd en het nodige onderhoud.",
      },
    ],
    order: 9,
  },
  {
    id: "kapper",
    slug: "kapper",
    categoryId: "beauty",
    name: "kapper",
    displayName: "Kapper",
    plural: "kappers",
    synonyms: ["kapsalon", "haarsalon", "knippen", "barbier", "kleuring", "balayage", "extensions", "bruidskapsel", "coiffeur"],
    active: true,
    seoEnabled: true,
    allowsSameDayUrgency: false,
    summary:
      "Een kapper verzorgt knip-, kleur- en stylingwerk voor dames en heren, van een onderhoudsbeurt tot kleurcorrecties en opsteekkapsels.",
    tasks: [
      { label: "Knippen", detail: "Dames, heren en kinderen, met of zonder wassen en föhnen." },
      { label: "Kleuren", detail: "Uitgroei bijwerken, volledige kleuring of een kleurcorrectie." },
      { label: "Highlights en balayage", detail: "Verhelderingstechnieken met folie of vrije hand." },
      { label: "Barbier", detail: "Baardverzorging, scheren en klassieke herenkapsels." },
      { label: "Bruids- en gelegenheidskapsels", detail: "Opsteekkapsels, eventueel met proefsessie." },
      { label: "Extensions", detail: "Plaatsen, onderhouden of verwijderen van haarverlenging." },
    ],
    priceFactors: [
      "De lengte en dikte van het haar",
      "Of het om een enkele behandeling of een combinatie gaat",
      "De complexiteit van een kleurcorrectie",
      "Of er een proefsessie gewenst is",
    ],
    faq: [
      {
        q: "Kan ik online een afspraak boeken?",
        a: "Via Solyn dien je een aanvraag in; het salon neemt daarna contact op om een moment vast te leggen dat voor jou past.",
      },
      {
        q: "Wat vermeld ik best bij een kleurcorrectie?",
        a: "De huidige kleur, wat er eerder gedaan is en waar je naartoe wil. Een foto helpt enorm om een realistische inschatting te krijgen.",
      },
    ],
    order: 10,
  },
] as const;

// ── Accessors ─────────────────────────────────────────────────────────────

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function activeServices(): Service[] {
  return SERVICES.filter((s) => s.active).sort((a, b) => a.order - b.order);
}

/** §33 — only services explicitly marked seoEnabled get an indexable hub page. */
export function indexableServices(): Service[] {
  return activeServices().filter((s) => s.seoEnabled);
}

export function servicesByCategory(categoryId: string): Service[] {
  return activeServices().filter((s) => s.categoryId === categoryId);
}

/**
 * §19 — synonym-tolerant search. Matches on name, slug and synonyms, ranking
 * prefix matches above substring matches so "lood" surfaces "loodgieter" first.
 */
export function searchServices(query: string, limit = 8): Service[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  const scored = activeServices()
    .map((s) => {
      const haystack = [s.name, s.displayName, s.slug, ...s.synonyms].map((h) =>
        h.toLowerCase(),
      );
      let best = Infinity;
      for (const h of haystack) {
        if (h === q) best = Math.min(best, 0);
        else if (h.startsWith(q)) best = Math.min(best, 1);
        else if (h.includes(q)) best = Math.min(best, 2);
        else {
          // token prefix, so "sanitair inst" still finds "sanitair installateur"
          for (const token of h.split(/[\s-]+/)) {
            if (token.startsWith(q)) best = Math.min(best, 1.5);
          }
        }
      }
      return { service: s, score: best };
    })
    .filter((r) => r.score !== Infinity)
    .sort((a, b) => a.score - b.score || a.service.order - b.service.order);

  return scored.slice(0, limit).map((r) => r.service);
}
