/**
 * §22 — locations are data. The architecture is not hardcoded around Limburg,
 * but Limburg is the only market with content today.
 *
 * §8 / §9 — Tongeren is LEVEL 1 and is the only city where Solyn has a real
 * Google Business Profile. Every other municipality is a service area. None of
 * them is ever presented as an office.
 */

export type ExpansionLevel = 1 | 2 | 3 | 4;

export interface Location {
  id: string;
  slug: string;
  country: string;
  region: string;
  municipality: string;
  /** Real Belgian postal codes for the municipality. */
  postalCodes: string[];
  /** Real sub-municipalities. Used for genuine local specificity, not padding. */
  subMunicipalities: string[];
  /** Real neighbouring municipalities. */
  neighbours: string[];
  /** §9 expansion priority. */
  level: ExpansionLevel;
  active: boolean;
  /**
   * §33 — whether this location may appear in indexable service/location
   * pages. Being listed here is NOT sufficient; see publication.ts.
   */
  seoEnabled: boolean;
  latitude: number;
  longitude: number;
  /**
   * True only for municipalities Solyn already publicly declares as served in
   * its live structured data. Used to keep claims honest.
   */
  declaredServiceArea: boolean;
}

export const LOCATIONS: readonly Location[] = [
  // ── LEVEL 1 — the real local entity ────────────────────────────────────
  {
    id: "tongeren",
    slug: "tongeren",
    country: "BE",
    region: "Limburg",
    municipality: "Tongeren",
    postalCodes: ["3700"],
    subMunicipalities: [
      "Berg", "Diets-Heur", "Genoelselderen", "Haren", "Henis", "Kolmont",
      "Koninksem", "Lauw", "Mal", "Nerem", "Overrepen", "Piringen", "Riksingen",
      "Rutten", "'s Herenelderen", "Sluizen", "Vreren", "Widooie",
    ],
    neighbours: ["Bilzen", "Borgloon", "Riemst", "Hoeselt", "Herstappe", "Heers"],
    level: 1,
    active: true,
    seoEnabled: true,
    latitude: 50.7803,
    longitude: 5.4648,
    declaredServiceArea: true,
  },

  // ── LEVEL 2 — adjacent municipalities, all declared service areas ──────
  {
    id: "bilzen",
    slug: "bilzen",
    country: "BE",
    region: "Limburg",
    municipality: "Bilzen",
    postalCodes: ["3740"],
    subMunicipalities: [
      "Beverst", "Eigenbilzen", "Grote-Spouwen", "Hees", "Hoelbeek",
      "Kleine-Spouwen", "Martenslinde", "Mopertingen", "Munsterbilzen",
      "Rijkhoven", "Rosmeer", "Spouwen", "Waltwilder",
    ],
    neighbours: ["Tongeren", "Hoeselt", "Riemst", "Lanaken", "Genk", "Diepenbeek"],
    level: 2,
    active: true,
    seoEnabled: true,
    latitude: 50.8714,
    longitude: 5.5178,
    declaredServiceArea: true,
  },
  {
    id: "borgloon",
    slug: "borgloon",
    country: "BE",
    region: "Limburg",
    municipality: "Borgloon",
    postalCodes: ["3840"],
    subMunicipalities: [
      "Bommershoven", "Broekom", "Gors-Opleeuw", "Gotem", "Groot-Loon",
      "Hendrieken", "Hoepertingen", "Jesseren", "Kerniel", "Kolmont",
      "Kuttekoven", "Rijkel", "Voort",
    ],
    neighbours: ["Tongeren", "Heers", "Wellen", "Kortessem", "Sint-Truiden"],
    level: 2,
    active: true,
    seoEnabled: true,
    latitude: 50.8058,
    longitude: 5.3436,
    declaredServiceArea: true,
  },
  {
    id: "riemst",
    slug: "riemst",
    country: "BE",
    region: "Limburg",
    municipality: "Riemst",
    postalCodes: ["3770"],
    subMunicipalities: [
      "Bolder", "Genoelselderen", "Herderen", "Kanne", "Membruggen",
      "Millen", "Val-Meer", "Vlijtingen", "Vroenhoven", "Zichen-Zussen-Bolder",
    ],
    neighbours: ["Tongeren", "Bilzen", "Lanaken", "Maastricht (NL)", "Voeren"],
    level: 2,
    active: true,
    seoEnabled: true,
    latitude: 50.8036,
    longitude: 5.6033,
    declaredServiceArea: true,
  },
  {
    id: "hoeselt",
    slug: "hoeselt",
    country: "BE",
    region: "Limburg",
    municipality: "Hoeselt",
    postalCodes: ["3730"],
    subMunicipalities: ["Alt-Hoeselt", "Romershoven", "Schalkhoven", "Sint-Huibrechts-Hern", "Werm"],
    neighbours: ["Tongeren", "Bilzen", "Kortessem", "Riemst"],
    level: 2,
    active: true,
    seoEnabled: true,
    latitude: 50.8497,
    longitude: 5.4894,
    declaredServiceArea: true,
  },

  // ── LEVEL 3 — larger Limburg markets ───────────────────────────────────
  {
    id: "hasselt",
    slug: "hasselt",
    country: "BE",
    region: "Limburg",
    municipality: "Hasselt",
    postalCodes: ["3500", "3501", "3510", "3511", "3512"],
    subMunicipalities: ["Kermt", "Kuringen", "Sint-Lambrechts-Herk", "Spalbeek", "Stevoort", "Wimmertingen", "Runkst", "Banneuxwijk"],
    neighbours: ["Genk", "Diepenbeek", "Zonhoven", "Herk-de-Stad", "Alken", "Lummen"],
    level: 3,
    active: true,
    seoEnabled: true,
    latitude: 50.9307,
    longitude: 5.3378,
    declaredServiceArea: true,
  },
  {
    id: "sint-truiden",
    slug: "sint-truiden",
    country: "BE",
    region: "Limburg",
    municipality: "Sint-Truiden",
    postalCodes: ["3800"],
    subMunicipalities: [
      "Aalst", "Brustem", "Duras", "Engelmanshoven", "Gelinden", "Gorsem",
      "Groot-Gelmen", "Halmaal", "Kerkom-bij-Sint-Truiden", "Melveren",
      "Nieuwerkerken", "Ordingen", "Runkelen", "Velm", "Wilderen", "Zepperen",
    ],
    neighbours: ["Borgloon", "Heers", "Gingelom", "Nieuwerkerken", "Alken", "Wellen"],
    level: 3,
    active: true,
    seoEnabled: true,
    latitude: 50.8167,
    longitude: 5.1869,
    declaredServiceArea: true,
  },
  {
    id: "genk",
    slug: "genk",
    country: "BE",
    region: "Limburg",
    municipality: "Genk",
    postalCodes: ["3600"],
    subMunicipalities: ["Waterschei", "Winterslag", "Zwartberg", "Boxbergheide", "Termien"],
    neighbours: ["Hasselt", "Diepenbeek", "Bilzen", "As", "Zutendaal", "Houthalen-Helchteren"],
    level: 3,
    active: true,
    seoEnabled: false,
    latitude: 50.9658,
    longitude: 5.5008,
    declaredServiceArea: false,
  },
  {
    id: "maasmechelen",
    slug: "maasmechelen",
    country: "BE",
    region: "Limburg",
    municipality: "Maasmechelen",
    postalCodes: ["3630"],
    subMunicipalities: ["Eisden", "Leut", "Mechelen-aan-de-Maas", "Meeswijk", "Opgrimbie", "Uikhoven", "Vucht"],
    neighbours: ["Lanaken", "Dilsen-Stokkem", "As", "Zutendaal"],
    level: 3,
    active: true,
    seoEnabled: false,
    latitude: 50.9647,
    longitude: 5.6942,
    declaredServiceArea: false,
  },
  {
    id: "lanaken",
    slug: "lanaken",
    country: "BE",
    region: "Limburg",
    municipality: "Lanaken",
    postalCodes: ["3620"],
    subMunicipalities: ["Gellik", "Neerharen", "Rekem", "Veldwezelt", "Smeermaas"],
    neighbours: ["Riemst", "Bilzen", "Zutendaal", "Maasmechelen", "Maastricht (NL)"],
    level: 3,
    active: true,
    seoEnabled: false,
    latitude: 50.8869,
    longitude: 5.6503,
    declaredServiceArea: false,
  },

  // ── LEVEL 4 — wider Limburg, defined but not published ─────────────────
  {
    id: "diepenbeek",
    slug: "diepenbeek",
    country: "BE",
    region: "Limburg",
    municipality: "Diepenbeek",
    postalCodes: ["3590"],
    subMunicipalities: [],
    neighbours: ["Hasselt", "Genk", "Bilzen", "Kortessem"],
    level: 4,
    active: true,
    seoEnabled: false,
    latitude: 50.9061,
    longitude: 5.4189,
    declaredServiceArea: false,
  },
  {
    id: "alken",
    slug: "alken",
    country: "BE",
    region: "Limburg",
    municipality: "Alken",
    postalCodes: ["3570"],
    subMunicipalities: [],
    neighbours: ["Hasselt", "Sint-Truiden", "Wellen", "Kortessem", "Nieuwerkerken"],
    level: 4,
    active: true,
    seoEnabled: false,
    latitude: 50.8747,
    longitude: 5.3089,
    declaredServiceArea: false,
  },
  {
    id: "zonhoven",
    slug: "zonhoven",
    country: "BE",
    region: "Limburg",
    municipality: "Zonhoven",
    postalCodes: ["3520"],
    subMunicipalities: [],
    neighbours: ["Hasselt", "Genk", "Houthalen-Helchteren", "Heusden-Zolder"],
    level: 4,
    active: true,
    seoEnabled: false,
    latitude: 50.9908,
    longitude: 5.3703,
    declaredServiceArea: false,
  },
  {
    id: "houthalen-helchteren",
    slug: "houthalen-helchteren",
    country: "BE",
    region: "Limburg",
    municipality: "Houthalen-Helchteren",
    postalCodes: ["3530"],
    subMunicipalities: ["Houthalen", "Helchteren", "Meulenberg"],
    neighbours: ["Zonhoven", "Genk", "Heusden-Zolder", "Peer", "Hechtel-Eksel"],
    level: 4,
    active: true,
    seoEnabled: false,
    latitude: 51.0325,
    longitude: 5.3742,
    declaredServiceArea: false,
  },
  {
    id: "beringen",
    slug: "beringen",
    country: "BE",
    region: "Limburg",
    municipality: "Beringen",
    postalCodes: ["3580", "3581", "3582", "3583"],
    subMunicipalities: ["Beverlo", "Koersel", "Paal"],
    neighbours: ["Heusden-Zolder", "Leopoldsburg", "Lummen", "Ham", "Tessenderlo"],
    level: 4,
    active: true,
    seoEnabled: false,
    latitude: 51.0489,
    longitude: 5.2247,
    declaredServiceArea: false,
  },
  {
    id: "heusden-zolder",
    slug: "heusden-zolder",
    country: "BE",
    region: "Limburg",
    municipality: "Heusden-Zolder",
    postalCodes: ["3550"],
    subMunicipalities: ["Heusden", "Zolder", "Bolderberg", "Berkenbos"],
    neighbours: ["Beringen", "Zonhoven", "Houthalen-Helchteren", "Lummen", "Hasselt"],
    level: 4,
    active: true,
    seoEnabled: false,
    latitude: 51.0322,
    longitude: 5.2903,
    declaredServiceArea: false,
  },
  {
    id: "lommel",
    slug: "lommel",
    country: "BE",
    region: "Limburg",
    municipality: "Lommel",
    postalCodes: ["3920"],
    subMunicipalities: ["Kerkhoven", "Kolonie", "Werkplaatsen"],
    neighbours: ["Pelt", "Hechtel-Eksel", "Mol", "Balen"],
    level: 4,
    active: true,
    seoEnabled: false,
    latitude: 51.2306,
    longitude: 5.3133,
    declaredServiceArea: false,
  },
  {
    id: "peer",
    slug: "peer",
    country: "BE",
    region: "Limburg",
    municipality: "Peer",
    postalCodes: ["3990"],
    subMunicipalities: ["Grote-Brogel", "Kleine-Brogel", "Wijchmaal"],
    neighbours: ["Bree", "Pelt", "Hechtel-Eksel", "Houthalen-Helchteren", "Bocholt"],
    level: 4,
    active: true,
    seoEnabled: false,
    latitude: 51.1308,
    longitude: 5.4581,
    declaredServiceArea: false,
  },
  {
    id: "bree",
    slug: "bree",
    country: "BE",
    region: "Limburg",
    municipality: "Bree",
    postalCodes: ["3960"],
    subMunicipalities: ["Beek", "Gerdingen", "Opitter", "Tongerlo", "Vostert"],
    neighbours: ["Peer", "Bocholt", "Kinrooi", "Maaseik", "Meeuwen-Gruitrode"],
    level: 4,
    active: true,
    seoEnabled: false,
    latitude: 51.1428,
    longitude: 5.5967,
    declaredServiceArea: false,
  },
  {
    id: "pelt",
    slug: "pelt",
    country: "BE",
    region: "Limburg",
    municipality: "Pelt",
    postalCodes: ["3900", "3910"],
    subMunicipalities: ["Overpelt", "Neerpelt", "Sint-Huibrechts-Lille"],
    neighbours: ["Lommel", "Peer", "Hamont-Achel", "Bocholt", "Hechtel-Eksel"],
    level: 4,
    active: true,
    seoEnabled: false,
    latitude: 51.2261,
    longitude: 5.4147,
    declaredServiceArea: false,
  },
] as const;

// ── Accessors ─────────────────────────────────────────────────────────────

export function getLocation(slug: string): Location | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}

export function activeLocations(): Location[] {
  return LOCATIONS.filter((l) => l.active);
}

export function locationsByLevel(level: ExpansionLevel): Location[] {
  return activeLocations().filter((l) => l.level === level);
}

/** Municipalities Solyn publicly declares it serves. */
export function declaredServiceAreas(): Location[] {
  return activeLocations().filter((l) => l.declaredServiceArea);
}

export const PRIMARY_LOCATION = LOCATIONS[0]!;
