/**
 * §21 — service-specific questions are CONFIGURATION, never branches.
 *
 * There is no `if (service === "loodgieter")` anywhere in this codebase. The
 * request flow renders whatever this file declares, so adding a service means
 * adding a record here — not touching a component.
 */

export type QuestionType =
  | "single-select"
  | "multi-select"
  | "text"
  | "textarea"
  | "number"
  | "boolean"
  | "upload";

export interface QuestionOption {
  label: string;
  value: string;
}

export interface QuestionDefinition {
  id: string;
  type: QuestionType;
  label: string;
  /** Optional helper text shown under the label. */
  hint?: string;
  required: boolean;
  options?: QuestionOption[];
  placeholder?: string;
}

export interface ServiceQuestionConfig {
  serviceId: string;
  questions: QuestionDefinition[];
}

/**
 * Asked for every service, before the service-specific set. Keeping these here
 * rather than in the component means the whole question graph is inspectable
 * in one place.
 */
export const UNIVERSAL_DETAIL_QUESTIONS: QuestionDefinition[] = [
  {
    id: "property-type",
    type: "single-select",
    label: "Om wat voor pand gaat het?",
    required: true,
    options: [
      { label: "Woning", value: "residential" },
      { label: "Appartement", value: "apartment" },
      { label: "Handelspand of kantoor", value: "commercial" },
      { label: "Andere", value: "other" },
    ],
  },
];

export const SERVICE_QUESTIONS: readonly ServiceQuestionConfig[] = [
  {
    serviceId: "loodgieter",
    questions: [
      {
        id: "job-type",
        type: "single-select",
        label: "Waarover gaat je aanvraag?",
        required: true,
        options: [
          { label: "Lekkage of waterschade", value: "leak" },
          { label: "Kraan of sanitair vervangen", value: "replace-fixture" },
          { label: "Boiler of doorstromer", value: "boiler" },
          { label: "Badkamer installeren", value: "bathroom" },
          { label: "Leidingwerk aanpassen", value: "pipework" },
          { label: "Iets anders", value: "other" },
        ],
      },
      {
        id: "water-running",
        type: "boolean",
        label: "Loopt er op dit moment water dat je niet kunt stoppen?",
        hint: "Zo ja, sluit indien mogelijk de hoofdkraan af.",
        required: false,
      },
      {
        id: "material-supplied",
        type: "single-select",
        label: "Heb je het materiaal al?",
        required: false,
        options: [
          { label: "Nee, graag geleverd", value: "supplier" },
          { label: "Ja, ik heb het al", value: "customer" },
          { label: "Weet ik nog niet", value: "unknown" },
        ],
      },
    ],
  },
  {
    serviceId: "elektricien",
    questions: [
      {
        id: "job-type",
        type: "single-select",
        label: "Waarover gaat je aanvraag?",
        required: true,
        options: [
          { label: "Stopcontact of schakelaar", value: "outlet" },
          { label: "Zekeringkast vernieuwen", value: "fuse-box" },
          { label: "Keuring of conformiteit", value: "inspection" },
          { label: "Verlichting plaatsen", value: "lighting" },
          { label: "Herbekabeling", value: "rewiring" },
          { label: "Laadpaal of domotica", value: "ev-domotics" },
        ],
      },
      {
        id: "inspection-report",
        type: "boolean",
        label: "Heb je een keuringsverslag?",
        hint: "Je kunt het straks toevoegen. Dat versnelt een correcte inschatting.",
        required: false,
      },
      {
        id: "build-state",
        type: "single-select",
        label: "In welke staat is het pand?",
        required: false,
        options: [
          { label: "Bewoond, afgewerkt", value: "finished" },
          { label: "In renovatie", value: "renovation" },
          { label: "Ruwbouw", value: "shell" },
        ],
      },
    ],
  },
  {
    serviceId: "dakwerker",
    questions: [
      {
        id: "job-type",
        type: "single-select",
        label: "Waarover gaat je aanvraag?",
        required: true,
        options: [
          { label: "Daklek herstellen", value: "leak" },
          { label: "Pannen of leien vervangen", value: "tiles" },
          { label: "Plat dak vernieuwen", value: "flat-roof" },
          { label: "Dakgoot of afvoer", value: "gutter" },
          { label: "Dakisolatie", value: "insulation" },
          { label: "Volledige dakrenovatie", value: "full-renovation" },
        ],
      },
      {
        id: "roof-type",
        type: "single-select",
        label: "Wat voor dak is het?",
        required: true,
        options: [
          { label: "Hellend dak", value: "pitched" },
          { label: "Plat dak", value: "flat" },
          { label: "Combinatie", value: "mixed" },
        ],
      },
      {
        id: "water-ingress",
        type: "boolean",
        label: "Komt er op dit moment water binnen?",
        required: false,
      },
    ],
  },
  {
    serviceId: "schilder",
    questions: [
      {
        id: "job-type",
        type: "multi-select",
        label: "Wat moet er geschilderd worden?",
        required: true,
        options: [
          { label: "Muren", value: "walls" },
          { label: "Plafonds", value: "ceilings" },
          { label: "Deuren en ramen", value: "joinery" },
          { label: "Buitenschilderwerk", value: "exterior" },
          { label: "Gevel", value: "facade" },
          { label: "Behangen", value: "wallpaper" },
        ],
      },
      {
        id: "room-count",
        type: "number",
        label: "Over hoeveel ruimtes gaat het ongeveer?",
        required: false,
        placeholder: "Bijvoorbeeld 3",
      },
      {
        id: "occupied",
        type: "single-select",
        label: "Is de ruimte leeg?",
        required: false,
        options: [
          { label: "Ja, volledig leeg", value: "empty" },
          { label: "Deels ingericht", value: "partial" },
          { label: "Volledig ingericht", value: "furnished" },
        ],
      },
    ],
  },
  {
    serviceId: "tuinwerken",
    questions: [
      {
        id: "job-type",
        type: "multi-select",
        label: "Wat wil je laten doen?",
        required: true,
        options: [
          { label: "Tuinonderhoud", value: "maintenance" },
          { label: "Gazon aanleggen", value: "lawn" },
          { label: "Terras aanleggen", value: "terrace" },
          { label: "Oprit of verharding", value: "driveway" },
          { label: "Beplanting", value: "planting" },
          { label: "Afsluiting plaatsen", value: "fencing" },
        ],
      },
      {
        id: "surface",
        type: "number",
        label: "Over hoeveel vierkante meter gaat het ongeveer?",
        required: false,
        placeholder: "Bijvoorbeeld 120",
      },
      {
        id: "recurring",
        type: "single-select",
        label: "Eenmalig of terugkerend?",
        required: false,
        options: [
          { label: "Eenmalig", value: "once" },
          { label: "Terugkerend onderhoud", value: "recurring" },
        ],
      },
    ],
  },
  {
    serviceId: "ontstoppingsdienst",
    questions: [
      {
        id: "blockage-location",
        type: "single-select",
        label: "Waar zit de verstopping?",
        required: true,
        options: [
          { label: "Toilet", value: "toilet" },
          { label: "Keuken of gootsteen", value: "kitchen" },
          { label: "Douche of bad", value: "bathroom" },
          { label: "Hoofdriolering", value: "main-sewer" },
          { label: "Regenwaterafvoer", value: "rainwater" },
          { label: "Weet ik niet", value: "unknown" },
        ],
      },
      {
        id: "water-standing",
        type: "boolean",
        label: "Staat er water dat niet wegloopt?",
        required: false,
      },
      {
        id: "recurring-problem",
        type: "boolean",
        label: "Is dit al eerder gebeurd op dezelfde plek?",
        hint: "Terugkerende verstoppingen wijzen vaak op een structureel probleem.",
        required: false,
      },
    ],
  },
  {
    serviceId: "schoonmaak",
    questions: [
      {
        id: "job-type",
        type: "single-select",
        label: "Wat voor schoonmaak zoek je?",
        required: true,
        options: [
          { label: "Kantoorschoonmaak", value: "office" },
          { label: "Opleveringsschoonmaak", value: "move-out" },
          { label: "Ramen wassen", value: "windows" },
          { label: "Dieptereiniging", value: "deep-clean" },
          { label: "Gemeenschappelijke delen", value: "common-areas" },
        ],
      },
      {
        id: "frequency",
        type: "single-select",
        label: "Hoe vaak?",
        required: true,
        options: [
          { label: "Eenmalig", value: "once" },
          { label: "Wekelijks", value: "weekly" },
          { label: "Tweewekelijks", value: "biweekly" },
          { label: "Maandelijks", value: "monthly" },
        ],
      },
      {
        id: "surface",
        type: "number",
        label: "Hoeveel vierkante meter ongeveer?",
        required: false,
        placeholder: "Bijvoorbeeld 200",
      },
    ],
  },
  {
    serviceId: "garage",
    questions: [
      {
        id: "job-type",
        type: "single-select",
        label: "Waarover gaat je aanvraag?",
        required: true,
        options: [
          { label: "Onderhoudsbeurt", value: "service" },
          { label: "Remmen", value: "brakes" },
          { label: "Distributieriem", value: "timing-belt" },
          { label: "Keuring voorbereiden", value: "inspection" },
          { label: "Diagnose van een storing", value: "diagnostics" },
          { label: "Airco", value: "aircon" },
        ],
      },
      {
        id: "vehicle",
        type: "text",
        label: "Merk en model",
        required: true,
        placeholder: "Bijvoorbeeld Volkswagen Golf 2018",
      },
      {
        id: "mileage",
        type: "number",
        label: "Kilometerstand",
        required: false,
        placeholder: "Bijvoorbeeld 145000",
      },
      {
        id: "drivable",
        type: "boolean",
        label: "Rijdt de wagen nog?",
        required: false,
      },
    ],
  },
  {
    serviceId: "car-detailing",
    questions: [
      {
        id: "job-type",
        type: "multi-select",
        label: "Wat wil je laten doen?",
        required: true,
        options: [
          { label: "Exterieur detailing", value: "exterior" },
          { label: "Lakcorrectie", value: "paint-correction" },
          { label: "Keramische coating", value: "ceramic" },
          { label: "Interieurreiniging", value: "interior" },
          { label: "Lederbehandeling", value: "leather" },
          { label: "Klaarmaken voor verkoop", value: "resale" },
        ],
      },
      {
        id: "vehicle",
        type: "text",
        label: "Merk en model",
        required: true,
        placeholder: "Bijvoorbeeld BMW 3-reeks",
      },
      {
        id: "paint-condition",
        type: "single-select",
        label: "Hoe is de staat van de lak?",
        required: false,
        options: [
          { label: "Goed", value: "good" },
          { label: "Lichte krassen en swirls", value: "light" },
          { label: "Duidelijke krassen", value: "heavy" },
        ],
      },
    ],
  },
  {
    serviceId: "kapper",
    questions: [
      {
        id: "job-type",
        type: "multi-select",
        label: "Wat zoek je?",
        required: true,
        options: [
          { label: "Knippen", value: "cut" },
          { label: "Kleuren", value: "colour" },
          { label: "Highlights of balayage", value: "highlights" },
          { label: "Barbier", value: "barber" },
          { label: "Bruids- of gelegenheidskapsel", value: "occasion" },
          { label: "Extensions", value: "extensions" },
        ],
      },
      {
        id: "hair-length",
        type: "single-select",
        label: "Haarlengte",
        required: false,
        options: [
          { label: "Kort", value: "short" },
          { label: "Halflang", value: "medium" },
          { label: "Lang", value: "long" },
        ],
      },
      {
        id: "previous-colour",
        type: "boolean",
        label: "Is je haar eerder gekleurd?",
        hint: "Belangrijk bij een kleurcorrectie.",
        required: false,
      },
    ],
  },
] as const;

export function questionsForService(serviceId: string): QuestionDefinition[] {
  const config = SERVICE_QUESTIONS.find((c) => c.serviceId === serviceId);
  return [...UNIVERSAL_DETAIL_QUESTIONS, ...(config?.questions ?? [])];
}
