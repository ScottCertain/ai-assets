import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get("token");

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  const prospectRes = await db().execute({
    sql: `
      SELECT first_name, email, crm_used
      FROM demo_prospects
      WHERE session_token = ?
      LIMIT 1
    `,
    args: [token],
  });

  const prospectRow = prospectRes.rows[0];
  if (!prospectRow) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const prospect = {
    first_name: prospectRow.first_name as string,
    email: prospectRow.email as string,
    crm_used: prospectRow.crm_used as string,
  };

  const callRes = await db().execute({
    sql: `
      SELECT
        caller_name, callback_number, lead_type, assigned_agent,
        interested_property, timeline, price_range, preferred_areas,
        preapproval_status, bedroom_count, appointment_booked,
        appointment_datetime, lead_source, lead_priority, call_summary,
        call_duration_seconds, user_sentiment
      FROM demo_calls
      WHERE email = ?
      ORDER BY created_at DESC
      LIMIT 1
    `,
    args: [prospect.email],
  });

  const callRow = callRes.rows[0];
  if (!callRow) {
    return NextResponse.json({
      prospect,
      call: null,
      call_status: "pending" as const,
    });
  }

  return NextResponse.json({
    prospect,
    call: {
      caller_name: callRow.caller_name,
      callback_number: callRow.callback_number,
      lead_type: callRow.lead_type,
      assigned_agent: callRow.assigned_agent,
      interested_property: callRow.interested_property,
      timeline: callRow.timeline,
      price_range: callRow.price_range,
      preferred_areas: callRow.preferred_areas,
      preapproval_status: callRow.preapproval_status,
      bedroom_count: callRow.bedroom_count,
      appointment_booked: callRow.appointment_booked === 1,
      appointment_datetime: callRow.appointment_datetime,
      lead_source: callRow.lead_source,
      lead_priority: callRow.lead_priority,
      call_summary: callRow.call_summary,
      call_duration_seconds: callRow.call_duration_seconds,
      user_sentiment: callRow.user_sentiment,
    },
    call_status: "complete" as const,
  });
}
