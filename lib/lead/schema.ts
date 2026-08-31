import { z } from "zod";

/**
 * §24 — the Lead entity. §50 — privacy by design: only the fields genuinely
 * needed to route a request to a suitable provider are collected, and consent
 * is explicit and never pre-checked.
 */

export const LEAD_URGENCIES = [
  "URGENT_TODAY",
  "ASAP",
  "FEW_DAYS",
  "FEW_WEEKS",
  "RESEARCHING",
] as const;

export type LeadUrgency = (typeof LEAD_URGENCIES)[number];

export const URGENCY_LABELS: Record<LeadUrgency, string> = {
  URGENT_TODAY: "Vandaag — het is dringend",
  ASAP: "Zo snel mogelijk",
  FEW_DAYS: "Binnen enkele dagen",
  FEW_WEEKS: "Binnen enkele weken",
  RESEARCHING: "Ik ben aan het oriënteren",
};

export const LEAD_STATUSES = [
  "NEW",
  "MATCHING",
  "MATCHED",
  "DELIVERED",
  "CONTACTED",
  "CLOSED",
  "EXPIRED",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

/** Belgian postcodes are exactly four digits. */
const postcodeSchema = z
  .string()
  .trim()
  .regex(/^[1-9][0-9]{3}$/, "Geef een geldige Belgische postcode (4 cijfers).");

/** Permissive on formatting, strict on plausibility. */
const phoneSchema = z
  .string()
  .trim()
  .min(8, "Geef een geldig telefoonnummer.")
  .max(24)
  .regex(/^[+0-9][0-9\s().\-/]{6,}$/, "Geef een geldig telefoonnummer.");

export const leadInputSchema = z.object({
  serviceId: z.string().min(1),
  categoryId: z.string().min(1),

  /** §21 — free-form answers keyed by question id. */
  answers: z.record(z.string(), z.unknown()).default({}),

  description: z.string().trim().max(2000).optional(),

  location: z.object({
    postcode: postcodeSchema,
    municipality: z.string().trim().min(1).max(80),
  }),

  urgency: z.enum(LEAD_URGENCIES),

  customer: z.object({
    firstName: z.string().trim().min(1, "Vul je voornaam in.").max(60),
    email: z.string().trim().email("Geef een geldig e-mailadres."),
    phone: phoneSchema,
  }),

  consent: z.object({
    /** §50 — must be actively ticked. `literal(true)` makes that structural. */
    privacyAccepted: z.literal(true, {
      errorMap: () => ({ message: "Je moet akkoord gaan met het privacybeleid." }),
    }),
    /** §50 — never pre-checked, and genuinely optional. */
    marketingAccepted: z.boolean().default(false),
  }),
});

export type LeadInput = z.infer<typeof leadInputSchema>;

export interface Lead {
  id: string;
  serviceId: string;
  categoryId: string;
  answers: Record<string, unknown>;
  description?: string;
  location: {
    postcode: string;
    municipality: string;
    latitude?: number;
    longitude?: number;
  };
  urgency: LeadUrgency;
  uploads?: string[];
  customer: {
    firstName: string;
    email: string;
    phone: string;
  };
  consent: {
    privacyAcceptedAt: string;
    marketingAcceptedAt?: string;
  };
  status: LeadStatus;
  createdAt: string;
}

/** Turns validated input into the stored entity, stamping consent times. */
export function toLead(input: LeadInput, id: string): Lead {
  const now = new Date().toISOString();
  return {
    id,
    serviceId: input.serviceId,
    categoryId: input.categoryId,
    answers: input.answers,
    ...(input.description ? { description: input.description } : {}),
    location: {
      postcode: input.location.postcode,
      municipality: input.location.municipality,
    },
    urgency: input.urgency,
    customer: input.customer,
    consent: {
      privacyAcceptedAt: now,
      ...(input.consent.marketingAccepted ? { marketingAcceptedAt: now } : {}),
    },
    status: "NEW",
    createdAt: now,
  };
}
