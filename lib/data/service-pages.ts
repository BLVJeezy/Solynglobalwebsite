/**
 * Content records for the legacy B2B commercial routes.
 *
 * §5 — every `path` here is a real production route being preserved. The pages
 * are redesigned; the routes and their search intent are not (invariant 7).
 *
 * §7 invariant 3 — each record owns exactly ONE intent. `/seo-bureau` owns
 * "SEO bureau"; no other page targets it. The language variants
 * (/creation-site-web FR, /web-development-company EN) target the same service
 * in a different language, which is a distinct intent, not a duplicate.
 */

export interface ContentSection {
  heading: string;
  body: string[];
  /** Optional bullet list rendered under the body. */
  list?: Array<{ title: string; body: string }>;
}

export interface ServicePageContent {
  path: string;
  lang: "nl" | "fr" | "en";
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  sections: ContentSection[];
  faq: Array<{ q: string; a: string }>;
  /** Breadcrumb parent, if the page sits under a cluster head. */
  parent?: { name: string; path: string };
  closing: { heading: string; body: string };
}

export const SERVICE_PAGES: Record<string, ServicePageContent> = {
  "seo-bureau": {
    path: "/seo-bureau",
    lang: "nl",
    metaTitle: "SEO Bureau Limburg | Lokale SEO voor KMO's | Solyn Global",
    metaDescription:
      "SEO bureau uit Tongeren. Wij helpen KMO's in Limburg hoger scoren in Google met technische SEO, lokale SEO en een geoptimaliseerd Google Bedrijfsprofiel.",
    eyebrow: "SEO",
    h1: "SEO bureau voor KMO's in Limburg",
    intro:
      "Hoger in Google komen is geen kwestie van geluk. Het is een kwestie van een technisch gezonde website, content die aansluit op wat mensen effectief zoeken, en een Google Bedrijfsprofiel dat correct is ingericht. Daar zorgen wij voor.",
    primaryCta: { label: "Gratis SEO-audit aanvragen", href: "/book" },
    secondaryCta: { label: "Bekijk ons werk", href: "/portfolio" },
    sections: [
      {
        heading: "Wat een SEO-traject bij Solyn inhoudt",
        body: [
          "We beginnen altijd met een audit. Pas als duidelijk is waar de problemen zitten — en waar de kansen liggen — heeft het zin om te werken aan posities.",
        ],
        list: [
          {
            title: "Technische SEO",
            body: "Laadsnelheid, indexeerbaarheid, crawlbaarheid, structured data en een correcte sitemap. De fundering waar alles op steunt.",
          },
          {
            title: "Lokale SEO",
            body: "Zichtbaarheid in de kaartresultaten en in zoekopdrachten met een lokale intentie, gericht op uw eigen servicegebied.",
          },
          {
            title: "Google Bedrijfsprofiel",
            body: "Volledig ingevuld, correct gecategoriseerd en actief onderhouden — het profiel is vaak het eerste wat een lokale klant ziet.",
          },
          {
            title: "On-page optimalisatie",
            body: "Titels, koppenstructuur, interne links en content die aansluit bij de zoekintentie van uw klant.",
          },
          {
            title: "Zoekwoordonderzoek",
            body: "We kijken naar wat uw klanten effectief intypen, niet naar wat mooi klinkt in een rapport.",
          },
          {
            title: "Rapportage",
            body: "Posities, verkeer en aanvragen. Duidelijk en zonder ruis, zodat u ziet wat het oplevert.",
          },
        ],
      },
      {
        heading: "Waarom lokale SEO anders werkt",
        body: [
          "Bij een lokale zoekopdracht speelt afstand mee. Google toont bedrijven die dicht bij de zoeker zitten, met een profiel dat compleet is en een website die de link tussen dienst en regio duidelijk maakt.",
          "Dat betekent dat een sterke lokale positie iets anders vraagt dan een nationale. Wij bouwen die relevantie op rond uw echte werkgebied — niet rond gemeenten waar u nooit komt.",
        ],
      },
      {
        heading: "Werken zonder jaarcontract",
        body: [
          "Wij werken zonder jaarcontracten. U betaalt maandelijks en kunt maandelijks opzeggen. We starten met een pilotperiode zodat u resultaat ziet voor u zich vastlegt.",
        ],
      },
    ],
    faq: [
      {
        q: "Hoe lang duurt het voor SEO resultaat geeft?",
        a: "Technische verbeteringen kunnen binnen enkele weken effect hebben. Voor concurrentiële zoekopdrachten is enkele maanden realistischer. Wie u iets anders belooft, verkoopt u iets.",
      },
      {
        q: "Kunnen jullie een positie garanderen?",
        a: "Nee, en niemand kan dat. Google bepaalt de rangschikking. Wat we wel doen is de factoren aanpakken waar we invloed op hebben, en transparant rapporteren wat dat oplevert.",
      },
      {
        q: "Werken jullie ook aan bestaande websites?",
        a: "Ja. In veel gevallen is de bestaande site prima en zit het probleem in de techniek, de structuur of het Google Bedrijfsprofiel. De audit maakt dat duidelijk.",
      },
    ],
    closing: {
      heading: "Begin met weten waar u staat",
      body: "De gratis SEO-audit geeft u een concreet overzicht van uw technische status, uw zichtbaarheid en uw concurrentie in de regio.",
    },
  },

  "webdesign-bureau": {
    path: "/webdesign-bureau",
    lang: "nl",
    metaTitle: "Webdesign Bureau | Professionele Websites voor KMO's | Solyn Global",
    metaDescription:
      "Webdesign bureau uit Tongeren. Wij bouwen snelle, professionele websites voor KMO's en zelfstandigen die gevonden willen worden in Google.",
    eyebrow: "Webdesign",
    h1: "Webdesign bureau voor KMO's en zelfstandigen",
    intro:
      "Een website is geen visitekaartje. Het is het punt waar iemand beslist om u te bellen of door te klikken naar een concurrent. Wij bouwen sites die die beslissing in uw voordeel laten uitvallen.",
    primaryCta: { label: "Gratis SEO-audit aanvragen", href: "/book" },
    secondaryCta: { label: "Bekijk ons werk", href: "/portfolio" },
    sections: [
      {
        heading: "Wat u van ons krijgt",
        body: [],
        list: [
          {
            title: "Snelheid",
            body: "Een trage site kost bezoekers en posities. Wij bouwen licht en meten het resultaat.",
          },
          {
            title: "Mobiel eerst",
            body: "Het merendeel van het lokale zoekverkeer is mobiel. Mobiel is een eigen ontwerp, geen verkleinde desktop.",
          },
          {
            title: "Vindbaar vanaf dag één",
            body: "Correcte titels, koppenstructuur, sitemap en structured data zitten er standaard in.",
          },
          {
            title: "Gericht op aanvragen",
            body: "Duidelijke call-to-actions en een formulier dat mensen effectief invullen.",
          },
        ],
      },
      {
        heading: "Webdesign per regio",
        body: [
          "Wij werken vanuit Tongeren voor bedrijven in heel Limburg en daarbuiten. Voor de meeste gemeenten hebben we een aparte pagina met lokale context — die vindt u onderaan deze pagina.",
        ],
      },
    ],
    faq: [
      {
        q: "Hoe lang duurt het bouwen van een website?",
        a: "De meeste websites worden opgeleverd in 7 tot 14 dagen na de kickoff. De timing hangt af van de scope en hoe snel content wordt aangeleverd.",
      },
      {
        q: "Wat kost een website?",
        a: "Dat hangt af van de omvang. We werken met een vaste prijs die vooraf vastligt, zodat er achteraf geen verrassingen zijn. De audit is de basis voor dat voorstel.",
      },
      {
        q: "Kan ik zelf teksten aanpassen?",
        a: "Ja. We leveren de site zo op dat u zelf content kunt beheren, en we tonen hoe dat werkt bij de oplevering.",
      },
    ],
    closing: {
      heading: "Een website die klanten oplevert",
      body: "Vraag een gratis audit aan en ontdek wat er vandaag misgaat en wat er te winnen valt.",
    },
  },

  "website-laten-maken": {
    path: "/website-laten-maken",
    lang: "nl",
    metaTitle: "Website Laten Maken in Limburg | Vaste Prijs | Solyn Global",
    metaDescription:
      "Website laten maken bij een bureau uit Tongeren? Snelle, professionele websites met vaste prijs voor KMO's en zelfstandigen in Limburg. Gratis audit.",
    eyebrow: "Website laten maken",
    h1: "Website laten maken in Limburg",
    intro:
      "U wilt een website die er professioneel uitziet, snel laadt en effectief aanvragen oplevert. Geen bouwpakket, geen sjabloon dat iedereen heeft, en geen verrassingen op de factuur.",
    primaryCta: { label: "Gratis SEO-audit aanvragen", href: "/book" },
    secondaryCta: { label: "Bekijk ons werk", href: "/portfolio" },
    parent: { name: "Webdesign", path: "/webdesign-bureau" },
    sections: [
      {
        heading: "Hoe het traject verloopt",
        body: [],
        list: [
          {
            title: "1. Gratis audit",
            body: "We analyseren uw huidige zichtbaarheid en uw concurrentie in de regio. U krijgt een concreet overzicht.",
          },
          {
            title: "2. Voorstel met vaste prijs",
            body: "U weet wat het kost en wat u krijgt voor we beginnen.",
          },
          {
            title: "3. Ontwerp en opbouw",
            body: "We bouwen de site en houden u onderweg op de hoogte. U beslist mee over de richting.",
          },
          {
            title: "4. Lancering",
            body: "De site gaat live, technisch correct opgeleverd, met uw Google Bedrijfsprofiel mee geoptimaliseerd.",
          },
        ],
      },
      {
        heading: "Wat er standaard in zit",
        body: [
          "Elke site die we opleveren is mobielvriendelijk, snel, en technisch klaar om geïndexeerd te worden. Dat is geen meerprijs — dat is de basis.",
        ],
      },
    ],
    faq: [
      {
        q: "Wat kost een website laten maken?",
        a: "We werken met een vaste prijs per project, bepaald na de audit. Zo weet u vooraf wat het kost en zijn er achteraf geen verborgen kosten.",
      },
      {
        q: "Hoe snel staat mijn website online?",
        a: "De meeste websites worden opgeleverd in 7 tot 14 dagen na de kickoff, afhankelijk van de scope en de aanlevering van content.",
      },
      {
        q: "Zit hosting en onderhoud erbij?",
        a: "Dat bespreken we in het voorstel. We werken maandelijks opzegbaar, zonder jaarcontracten.",
      },
    ],
    closing: {
      heading: "Klaar om te starten?",
      body: "Vraag een gratis SEO-audit aan. Daaruit volgt een concreet voorstel met vaste prijs.",
    },
  },

  "creation-site-web": {
    path: "/creation-site-web",
    lang: "fr",
    metaTitle: "Création Site Web en Limbourg | Prix Fixe | Solyn Global",
    metaDescription:
      "Création de site web par une agence de Tongres. Sites rapides et professionnels pour PME et indépendants au Limbourg. Audit gratuit.",
    eyebrow: "Création site web",
    h1: "Création de site web au Limbourg",
    intro:
      "Vous voulez un site professionnel, rapide, qui génère réellement des demandes. Pas un modèle standard, pas de mauvaise surprise sur la facture.",
    primaryCta: { label: "Demander un audit gratuit", href: "/book" },
    secondaryCta: { label: "Voir nos réalisations", href: "/portfolio" },
    parent: { name: "Webdesign", path: "/webdesign-bureau" },
    sections: [
      {
        heading: "Notre approche",
        body: [],
        list: [
          {
            title: "1. Audit gratuit",
            body: "Nous analysons votre visibilité actuelle et votre concurrence dans la région.",
          },
          {
            title: "2. Proposition à prix fixe",
            body: "Vous savez ce que cela coûte avant que nous commencions.",
          },
          {
            title: "3. Conception et développement",
            body: "Nous construisons le site et vous tenons informé tout au long du projet.",
          },
          {
            title: "4. Mise en ligne",
            body: "Le site est livré techniquement correct, avec votre fiche Google optimisée.",
          },
        ],
      },
      {
        heading: "Ce qui est inclus",
        body: [
          "Chaque site que nous livrons est adapté au mobile, rapide et techniquement prêt à être indexé par Google. Ce n'est pas une option, c'est la base.",
        ],
      },
    ],
    faq: [
      {
        q: "Combien coûte la création d'un site web ?",
        a: "Nous travaillons à prix fixe par projet, déterminé après l'audit. Vous savez donc à l'avance ce que cela coûte.",
      },
      {
        q: "Quel est le délai de livraison ?",
        a: "La plupart des sites sont livrés en 7 à 14 jours après le lancement du projet, selon l'ampleur et la fourniture du contenu.",
      },
      {
        q: "Travaillez-vous en néerlandais et en français ?",
        a: "Oui. Nous travaillons en néerlandais, en français et en anglais.",
      },
    ],
    closing: {
      heading: "Prêt à démarrer ?",
      body: "Demandez un audit gratuit. Vous recevrez une proposition concrète à prix fixe.",
    },
  },

  "web-development-company": {
    path: "/web-development-company",
    lang: "en",
    metaTitle: "Web Development Company in Belgium | Solyn Global",
    metaDescription:
      "Web development company based in Tongeren, Belgium. Fast, professional websites and custom software for SMEs and startups. Free audit.",
    eyebrow: "Web development",
    h1: "Web development company in Belgium",
    intro:
      "You want a website that looks professional, loads fast and actually generates enquiries. No template everyone else is using, and no surprises on the invoice.",
    primaryCta: { label: "Request a free audit", href: "/book" },
    secondaryCta: { label: "See our work", href: "/portfolio" },
    parent: { name: "Webdesign", path: "/webdesign-bureau" },
    sections: [
      {
        heading: "How we work",
        body: [],
        list: [
          {
            title: "1. Free audit",
            body: "We analyse your current visibility and your competition in your market.",
          },
          {
            title: "2. Fixed-price proposal",
            body: "You know what it costs and what you get before we start.",
          },
          {
            title: "3. Design and build",
            body: "We build the site and keep you in the loop throughout.",
          },
          {
            title: "4. Launch",
            body: "The site goes live technically sound, with your Google Business Profile optimised.",
          },
        ],
      },
      {
        heading: "What's included as standard",
        body: [
          "Every site we deliver is mobile-first, fast and technically ready to be indexed. That is not an upsell — it is the baseline.",
        ],
      },
    ],
    faq: [
      {
        q: "What does a website cost?",
        a: "We work with a fixed price per project, set after the audit. You know the cost upfront and there are no hidden charges later.",
      },
      {
        q: "How quickly can you deliver?",
        a: "Most websites are delivered within 7 to 14 days of kickoff, depending on scope and how quickly content is supplied.",
      },
      {
        q: "Which languages do you work in?",
        a: "Dutch, French and English.",
      },
    ],
    closing: {
      heading: "Ready to start?",
      body: "Request a free audit and get a concrete fixed-price proposal.",
    },
  },

  "startup-website": {
    path: "/startup-website",
    lang: "nl",
    metaTitle: "Startup Website Laten Maken | Snel Live | Solyn Global",
    metaDescription:
      "Startup website laten maken? Snel live met een professionele site die investeerders en eerste klanten overtuigt. Vaste prijs, korte doorlooptijd.",
    eyebrow: "Startups",
    h1: "Website voor startups",
    intro:
      "Als startup heeft u geen maanden om te wachten op een website. U heeft iets nodig dat er vandaag professioneel uitziet, snel live staat en meegroeit met wat u bouwt.",
    primaryCta: { label: "Plan een gesprek", href: "/book" },
    secondaryCta: { label: "Bekijk ons werk", href: "/portfolio" },
    sections: [
      {
        heading: "Waar startups tegenaan lopen",
        body: [
          "Het product verandert nog. De positionering is nog niet vast. En toch moet er een site staan die investeerders, eerste klanten en kandidaten overtuigt.",
          "Wij bouwen daarvoor een site die snel staat en makkelijk aan te passen is wanneer uw verhaal scherper wordt.",
        ],
      },
      {
        heading: "Wat we typisch opleveren",
        body: [],
        list: [
          { title: "Landing page die converteert", body: "Eén duidelijke boodschap, één duidelijke actie." },
          { title: "Snelle doorlooptijd", body: "Live in dagen, niet in maanden." },
          { title: "Meegroeiend", body: "Opgebouwd zodat uitbreiden later geen herbouw betekent." },
          { title: "Meetbaar", body: "Analytics correct ingericht vanaf dag één." },
        ],
      },
    ],
    faq: [
      {
        q: "Kunnen jullie werken met een beperkt budget?",
        a: "We bepalen samen de scope. Vaak is een scherpe landing page een beter startpunt dan een volledige site die u over drie maanden toch herschrijft.",
      },
      {
        q: "Wat als ons product nog verandert?",
        a: "Dat is normaal in deze fase. We bouwen de site zo op dat tekst en secties aanpasbaar zijn zonder herbouw.",
      },
    ],
    closing: {
      heading: "Snel live, zonder rommelig te worden",
      body: "Plan een gesprek en we bekijken wat er realistisch is binnen uw timing.",
    },
  },

  "mvp-development": {
    path: "/mvp-development",
    lang: "nl",
    metaTitle: "MVP Development | Van Idee naar Werkend Product | Solyn Global",
    metaDescription:
      "MVP development voor startups en ondernemers. Van idee naar een werkend product dat u kunt testen bij echte gebruikers. Duidelijke scope, vaste prijs.",
    eyebrow: "MVP",
    h1: "MVP development",
    intro:
      "Een MVP is geen half product. Het is het kleinste ding dat u kunt bouwen om te leren of uw idee werkt bij echte gebruikers. De kunst zit in wat u weglaat.",
    primaryCta: { label: "Plan een gesprek", href: "/book" },
    secondaryCta: { label: "Maatwerk software", href: "/maatwerk-software" },
    sections: [
      {
        heading: "Onze aanpak",
        body: [
          "We beginnen met de vraag die u wilt beantwoorden. Daaruit volgt wat er in de eerste versie moet zitten — en, belangrijker, wat er nog niet in hoeft.",
        ],
        list: [
          { title: "Scope bepalen", body: "Welke aanname test u, en wat is minimaal nodig om dat te doen?" },
          { title: "Bouwen", body: "Een werkend product, geen klikbaar ontwerp." },
          { title: "Meten", body: "Analytics zo ingericht dat u ziet wat gebruikers effectief doen." },
          { title: "Bijsturen", body: "Op basis van wat u leert, niet op basis van wat we vooraf dachten." },
        ],
      },
    ],
    faq: [
      {
        q: "Hoe lang duurt een MVP?",
        a: "Dat hangt volledig af van de scope. Juist daarom besteden we de eerste sessie aan het scherp krijgen van wat er wél en niet in moet.",
      },
      {
        q: "Wat gebeurt er na de MVP?",
        a: "Als het werkt, bouwen we verder op dezelfde basis. Als het niet werkt, heeft u dat snel en goedkoop geleerd — dat is ook een resultaat.",
      },
    ],
    closing: {
      heading: "Van idee naar iets dat u kunt testen",
      body: "Plan een gesprek en we bekijken samen wat de eerste versie moet kunnen.",
    },
  },

  "maatwerk-software": {
    path: "/maatwerk-software",
    lang: "nl",
    metaTitle: "Maatwerk Software Laten Ontwikkelen | Solyn Global",
    metaDescription:
      "Maatwerk software voor bedrijven die vastlopen op standaardpakketten. Interne tools, koppelingen en toepassingen op maat van uw proces.",
    eyebrow: "Maatwerk",
    h1: "Maatwerk software",
    intro:
      "Soms past geen enkel standaardpakket bij hoe u werkt. Dan bouwt u het proces om rond de software, of u laat software bouwen rond het proces. Wij doen het tweede.",
    primaryCta: { label: "Plan een gesprek", href: "/book" },
    secondaryCta: { label: "MVP development", href: "/mvp-development" },
    sections: [
      {
        heading: "Wanneer maatwerk zinvol is",
        body: [
          "Maatwerk is niet altijd het juiste antwoord. Als een bestaand pakket 90% dekt, is dat meestal de betere keuze.",
          "Het wordt interessant wanneer een proces uniek is voor uw bedrijf, wanneer u tijd verliest aan handmatig overtypen, of wanneer bestaande systemen niet met elkaar praten.",
        ],
        list: [
          { title: "Interne tools", body: "Toepassingen die één specifiek proces sneller en minder foutgevoelig maken." },
          { title: "Koppelingen", body: "Systemen die vandaag los van elkaar staan met elkaar laten communiceren." },
          { title: "Automatisering", body: "Repetitief handwerk uit uw proces halen." },
          { title: "Dashboards", body: "Cijfers die verspreid zitten samenbrengen op één plek." },
        ],
      },
    ],
    faq: [
      {
        q: "Is maatwerk niet duurder dan een standaardpakket?",
        a: "In aanschaf meestal wel. De vergelijking die telt is de tijd die u vandaag verliest aan handwerk, afgezet tegen de ontwikkelkost.",
      },
      {
        q: "Wat als we later willen uitbreiden?",
        a: "We bouwen zo dat uitbreiden mogelijk blijft. Dat is precies het voordeel van maatwerk boven een gesloten pakket.",
      },
    ],
    closing: {
      heading: "Software die past bij hoe u werkt",
      body: "Plan een gesprek en we bekijken of maatwerk in uw situatie de juiste keuze is.",
    },
  },
};

export function getServicePage(key: string): ServicePageContent | undefined {
  return SERVICE_PAGES[key];
}
