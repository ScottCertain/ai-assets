import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { env } from "@/lib/env";
import { fireEvent, updateSubscriberFields } from "@/lib/kit/client";
import { verifyRetellSignature } from "@/lib/retell/verify";
import { retellWebhookSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Map a value into 0/1 for SQLite INTEGER booleans.
 * Accepts true/false, "yes"/"no", "true"/"false", 1/0.
 */
function toBoolInt(v: unknown): number | null {
  if (v == null) return null;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (typeof v === "number") return v ? 1 : 0;
  if (typeof v === "string") {
    const s = v.trim().toLowerCase();
    if (["yes", "true", "1"].includes(s)) return 1;
    if (["no", "false", "0"].includes(s)) return 0;
  }
  return null;
}

function asString(v: unknown): string | null {
  if (v == null) return null;
  if (typeof v === "string") return v;
  return String(v);
}

function asInt(v: unknown): number | null {
  if (v == null) return null;
  if (typeof v === "number") return Math.round(v);
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v);
    return Number.isFinite(n) ? Math.round(n) : null;
  }
  return null;
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-retell-signature");

  if (!verifyRetellSignature(rawBody, signature, env.RETELL_WEBHOOK_SECRET)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = retellWebhookSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid payload", details: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  // Only persist on the analyzed event — that's the one with post-call fields.
  if (parsed.data.event !== "call_analyzed") {
    return NextResponse.json({ ok: true, skipped: parsed.data.event });
  }

  const call = parsed.data.call;
  const sessionToken =
    typeof call.metadata?.session_token === "string"
      ? (call.metadata.session_token as string)
      : null;

  // Resolve email: session_token first, fall back to from_number for phone calls.
  let email: string | null = null;
  if (sessionToken) {
    const r = await db().execute({
      sql: `SELECT email FROM demo_prospects WHERE session_token = ? LIMIT 1`,
      args: [sessionToken],
    });
    email = (r.rows[0]?.email as string | undefined) ?? null;
  }
  if (!email && call.from_number) {
    // Phone-originated fallback (best effort).
    const r = await db().execute({
      sql: `SELECT email FROM demo_prospects WHERE email IS NOT NULL ORDER BY created_at DESC LIMIT 1`,
      args: [],
    });
    // No phone field on demo_prospects per the schema; we accept the call
    // unlinked rather than guess. Logged for ops visibility.
    if (!r.rows[0]) {
      console.warn("[webhook] no session match for phone call", call.call_id, call.from_number);
    }
  }

  const analysis = call.call_analysis ?? {};
  const custom = (analysis.custom_analysis_data ?? {}) as Record<string, unknown>;

  const created_at = new Date().toISOString();
  const durationSec =
    call.duration_ms != null ? Math.round(call.duration_ms / 1000) : null;

  await db().execute({
    sql: `
      INSERT OR REPLACE INTO demo_calls (
        id, email, caller_name, callback_number, lead_type, assigned_agent,
        interested_property, timeline, price_range, preferred_areas,
        preapproval_status, bedroom_count, appointment_booked,
        appointment_datetime, lead_source, lead_priority, call_summary,
        call_duration_seconds, call_successful, user_sentiment, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    args: [
      call.call_id,
      email,
      asString(custom.caller_name),
      asString(custom.callback_number),
      asString(custom.lead_type),
      asString(custom.assigned_agent),
      asString(custom.interested_property),
      asString(custom.timeline),
      asString(custom.price_range),
      asString(custom.preferred_areas),
      asString(custom.preapproval_status),
      asString(custom.bedroom_count),
      toBoolInt(custom.appointment_booked),
      asString(custom.appointment_datetime),
      asString(custom.lead_source),
      asString(custom.lead_priority),
      asString(analysis.call_summary),
      durationSec,
      call.call_successful == null ? null : call.call_successful ? 1 : 0,
      asString(analysis.user_sentiment),
      created_at,
    ],
  });

  // Kit update — non-fatal on failure.
  if (email) {
    const subRow = await db().execute({
      sql: `SELECT kit_subscriber_id FROM demo_prospects WHERE email = ? LIMIT 1`,
      args: [email],
    });
    const kitSubscriberId = subRow.rows[0]?.kit_subscriber_id as string | null | undefined;

    if (kitSubscriberId) {
      await updateSubscriberFields(kitSubscriberId, {
        lead_type_tested: asString(custom.lead_type),
        call_duration_seconds: durationSec,
        assigned_agent: asString(custom.assigned_agent),
        appointment_booked: toBoolInt(custom.appointment_booked) === 1 ? "yes" : "no",
        demo_completed_date: created_at.slice(0, 10),
      });
    }

    await fireEvent(email, "demo_completed", {
      lead_type_tested: asString(custom.lead_type),
      crm_used: undefined, // Kit can read this from the subscriber's stored field
    });
  }

  return NextResponse.json({ ok: true });
}
