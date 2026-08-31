import { getLocation, LOCATIONS } from "@/lib/data/locations";
import type { Lead } from "@/lib/lead/schema";

/**
 * §25 / §26 — the Business entity and the matching engine.
 *
 * Deliberately NOT over-engineered for V1 (§26), but the shape is here so
 * matching stays possible later: weights are named and tunable, geography is
 * computed rather than string-matched, and eligibility is separated from
 * scoring so a business can be excluded for commercial reasons without
 * distorting the relevance score.
 *
 * There are no Business records yet — that data does not exist and is not
 * invented (§54). `matchLead` returns an empty array against an empty roster,
 * which is the honest V1 behaviour.
 */

export interface Business {
  id: string;
  companyName: string;
  /** Service ids this business accepts leads for. */
  services: string[];
  /** Location ids this business serves. */
  serviceAreas: string[];
  serviceRadiusKm?: number;
  latitude?: number;
  longitude?: number;
  contact: {
    email: string;
    phone?: string;
    whatsapp?: string;
  };
  notifications: {
    email: boolean;
    whatsapp: boolean;
    dashboard: boolean;
  };
  /** §28 — kept compatible with a prepaid balance model. */
  leadAccount: {
    active: boolean;
    balance: number;
    maxLeadVolume?: number;
    leadsReceivedThisPeriod?: number;
  };
}

/** Tunable weights (§26). Changing behaviour should not mean changing logic. */
export const WEIGHTS = {
  service: 0.45,
  subService: 0.15,
  geographic: 0.3,
  availability: 0.1,
} as const;

export interface MatchResult {
  business: Business;
  score: number;
  reasons: string[];
}

/** Great-circle distance in kilometres. */
export function distanceKm(
  a: { latitude: number; longitude: number },
  b: { latitude: number; longitude: number },
): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.sin(dLon / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
  return 2 * R * Math.asin(Math.sqrt(h));
}

/**
 * §28 — commercial eligibility, kept separate from relevance. A business that
 * is out of credit is not a bad match; it is simply not deliverable right now.
 */
export function isEligible(business: Business, leadPrice: number): boolean {
  if (!business.leadAccount.active) return false;
  if (business.leadAccount.balance < leadPrice) return false;
  const { maxLeadVolume, leadsReceivedThisPeriod = 0 } = business.leadAccount;
  if (maxLeadVolume !== undefined && leadsReceivedThisPeriod >= maxLeadVolume) return false;
  return true;
}

function geographicScore(business: Business, lead: Lead): { score: number; reason: string } {
  const leadLocation = findLeadLocation(lead);

  // Declared service area is the strongest, most explicit signal.
  if (leadLocation && business.serviceAreas.includes(leadLocation.id)) {
    return { score: 1, reason: `Actief in ${leadLocation.municipality}` };
  }

  // Fall back to radius when both sides have coordinates.
  if (
    business.serviceRadiusKm !== undefined &&
    business.latitude !== undefined &&
    business.longitude !== undefined &&
    leadLocation
  ) {
    const d = distanceKm(
      { latitude: business.latitude, longitude: business.longitude },
      { latitude: leadLocation.latitude, longitude: leadLocation.longitude },
    );
    if (d <= business.serviceRadiusKm) {
      // Linear decay: closer is better within the radius.
      return {
        score: 1 - d / business.serviceRadiusKm / 2,
        reason: `${Math.round(d)} km van ${leadLocation.municipality}`,
      };
    }
  }

  return { score: 0, reason: "Buiten het opgegeven werkgebied" };
}

function findLeadLocation(lead: Lead) {
  const byPostcode = lead.location.postcode;
  const bySlug = lead.location.municipality.toLowerCase().replace(/\s+/g, "-");
  return (
    getLocation(bySlug) ??
    // Postcode is the more reliable key when the typed municipality is messy.
    findLocationByPostcode(byPostcode)
  );
}

function findLocationByPostcode(postcode: string) {
  return LOCATIONS.find((l) => l.postalCodes.includes(postcode));
}

/**
 * Scores and ranks businesses for a lead. Returns only eligible businesses
 * with a non-zero geographic and service match.
 */
export function matchLead(
  lead: Lead,
  roster: Business[],
  options: { leadPrice?: number; limit?: number } = {},
): MatchResult[] {
  const { leadPrice = 0, limit = 5 } = options;

  const results: MatchResult[] = [];

  for (const business of roster) {
    if (!isEligible(business, leadPrice)) continue;

    const serviceMatch = business.services.includes(lead.serviceId) ? 1 : 0;
    if (serviceMatch === 0) continue;

    const geo = geographicScore(business, lead);
    if (geo.score === 0) continue;

    // V1 has no sub-service taxonomy; the field exists so adding one later
    // does not require reshaping the score.
    const subServiceMatch = 0;

    // V1 has no availability calendar. Neutral rather than penalising.
    const availability = 0.5;

    const score =
      serviceMatch * WEIGHTS.service +
      subServiceMatch * WEIGHTS.subService +
      geo.score * WEIGHTS.geographic +
      availability * WEIGHTS.availability;

    results.push({
      business,
      score,
      reasons: [`Biedt ${lead.serviceId} aan`, geo.reason],
    });
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}
