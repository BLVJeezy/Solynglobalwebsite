/**
 * §18 — categories are data, not branches in a component.
 */

export type ServiceCategoryId =
  | "home-renovation"
  | "beauty"
  | "automotive"
  | "wellbeing"
  | "business-services"
  | "events"
  | "cleaning"
  | "urgent-services";

export interface ServiceCategory {
  id: ServiceCategoryId;
  name: string;
  /** Short, plain-language framing shown on the category card. */
  blurb: string;
  /**
   * §23 — URGENT_TODAY is only offered where same-day intervention is a real
   * thing a provider can do. Offering it for a haircut is noise.
   */
  allowsSameDayUrgency: boolean;
  order: number;
}

export const CATEGORIES: readonly ServiceCategory[] = [
  {
    id: "home-renovation",
    name: "Woning & renovatie",
    blurb: "Van een lekkende leiding tot een volledige verbouwing.",
    allowsSameDayUrgency: true,
    order: 1,
  },
  {
    id: "urgent-services",
    name: "Dringende herstellingen",
    blurb: "Situaties die vandaag opgelost moeten worden.",
    allowsSameDayUrgency: true,
    order: 2,
  },
  {
    id: "cleaning",
    name: "Schoonmaak & onderhoud",
    blurb: "Eenmalig of terugkerend onderhoud, binnen en buiten.",
    allowsSameDayUrgency: false,
    order: 3,
  },
  {
    id: "automotive",
    name: "Auto & mobiliteit",
    blurb: "Onderhoud, herstelling en verzorging van je wagen.",
    allowsSameDayUrgency: true,
    order: 4,
  },
  {
    id: "beauty",
    name: "Haar & uiterlijke verzorging",
    blurb: "Salons en specialisten in jouw buurt.",
    allowsSameDayUrgency: false,
    order: 5,
  },
  {
    id: "wellbeing",
    name: "Gezondheid & welzijn",
    blurb: "Begeleiding en behandelingen dicht bij huis.",
    allowsSameDayUrgency: false,
    order: 6,
  },
  {
    id: "events",
    name: "Events & fotografie",
    blurb: "Vakmensen voor je feest, huwelijk of bedrijfsevent.",
    allowsSameDayUrgency: false,
    order: 7,
  },
  {
    id: "business-services",
    name: "Zakelijke diensten",
    blurb: "Ondersteuning voor ondernemers en zelfstandigen.",
    allowsSameDayUrgency: false,
    order: 8,
  },
] as const;

export function getCategory(id: ServiceCategoryId): ServiceCategory | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function categoriesInOrder(): ServiceCategory[] {
  return [...CATEGORIES].sort((a, b) => a.order - b.order);
}
