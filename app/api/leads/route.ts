import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getService } from "@/lib/data/services";
import { leadInputSchema, toLead } from "@/lib/lead/schema";

export const runtime = "nodejs";

/**
 * §24 / §27 — lead intake.
 *
 * V1 validates, normalises and acknowledges. Delivery (dashboard / email /
 * WhatsApp) and matching are separate concerns and are deliberately not wired
 * to an invented provider here — there is no business roster yet (§54).
 *
 * The persistence call is isolated in `persistLead` so swapping in the real
 * datastore is a one-function change that touches no validation logic.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
  }

  const parsed = leadInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "VALIDATION_FAILED",
        // Field-level messages so the client can highlight the right input.
        issues: parsed.error.issues.map((i) => ({
          path: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 422 },
    );
  }

  // The service must exist and be active — never trust a client-supplied id.
  const service = getService(parsed.data.serviceId) ??
    // The flow submits slugs; accept either, resolve to the record.
    undefined;
  if (!service || !service.active) {
    return NextResponse.json({ ok: false, error: "UNKNOWN_SERVICE" }, { status: 422 });
  }

  const lead = toLead(
    { ...parsed.data, serviceId: service.id, categoryId: service.categoryId },
    randomUUID(),
  );

  try {
    await persistLead(lead);
  } catch {
    return NextResponse.json({ ok: false, error: "STORAGE_FAILED" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, id: lead.id, status: lead.status }, { status: 201 });
}

/**
 * Persistence seam.
 *
 * No datastore is provisioned in this build, so the lead is logged
 * server-side and the request is acknowledged. This is honest V1 behaviour:
 * the contract, validation and entity shape are real, and swapping this body
 * for a database write is the only change needed.
 *
 * NOTE: the log line deliberately omits personal data (§50 — minimum
 * necessary). Only the id, service and coarse location are recorded.
 */
async function persistLead(lead: {
  id: string;
  serviceId: string;
  location: { postcode: string };
  urgency: string;
}): Promise<void> {
  console.info(
    `[lead] ${lead.id} service=${lead.serviceId} postcode=${lead.location.postcode} urgency=${lead.urgency}`,
  );
}
