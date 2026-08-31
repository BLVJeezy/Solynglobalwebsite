import type { Service } from "@/lib/data/services";

/**
 * §20 — the request flow is a state machine, not a 15-field form.
 *
 * Steps are derived from the selected service rather than hardcoded, so a
 * service with no configured questions simply skips the DETAILS step instead of
 * showing an empty screen.
 */

export const LEAD_FORM_STEPS = [
  "SERVICE",
  "DETAILS",
  "LOCATION",
  "URGENCY",
  "PROJECT",
  "CONTACT",
  "CONSENT",
  "SUCCESS",
] as const;

export type LeadFormStep = (typeof LEAD_FORM_STEPS)[number];

export const STEP_LABELS: Record<LeadFormStep, string> = {
  SERVICE: "Dienst",
  DETAILS: "Details",
  LOCATION: "Locatie",
  URGENCY: "Timing",
  PROJECT: "Omschrijving",
  CONTACT: "Contact",
  CONSENT: "Bevestigen",
  SUCCESS: "Verzonden",
};

/**
 * Builds the step sequence for a given service.
 * `hasQuestions` false ⇒ DETAILS is omitted entirely.
 */
export function stepsFor(hasQuestions: boolean): LeadFormStep[] {
  return LEAD_FORM_STEPS.filter((s) => (s === "DETAILS" ? hasQuestions : true));
}

export function nextStep(current: LeadFormStep, steps: LeadFormStep[]): LeadFormStep {
  const i = steps.indexOf(current);
  return steps[Math.min(i + 1, steps.length - 1)] ?? current;
}

export function previousStep(current: LeadFormStep, steps: LeadFormStep[]): LeadFormStep {
  const i = steps.indexOf(current);
  return steps[Math.max(i - 1, 0)] ?? current;
}

/** Progress excluding SUCCESS, which is a terminal state rather than a step. */
export function progress(current: LeadFormStep, steps: LeadFormStep[]): {
  index: number;
  total: number;
} {
  const inputSteps: LeadFormStep[] = steps.filter((s) => s !== "SUCCESS");
  return {
    index: Math.min(inputSteps.indexOf(current) + 1, inputSteps.length),
    total: inputSteps.length,
  };
}

/**
 * §23 — URGENT_TODAY is only offered where a same-day call-out is a real thing
 * the trade does. Offering it for a haircut is noise.
 */
export function urgencyOptionsFor(service: Service | undefined) {
  const all = [
    { value: "URGENT_TODAY" as const, sameDayOnly: true },
    { value: "ASAP" as const, sameDayOnly: false },
    { value: "FEW_DAYS" as const, sameDayOnly: false },
    { value: "FEW_WEEKS" as const, sameDayOnly: false },
    { value: "RESEARCHING" as const, sameDayOnly: false },
  ];
  return all.filter((o) => !o.sameDayOnly || service?.allowsSameDayUrgency);
}
