import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { db } from "@/lib/db/client";
import { env } from "@/lib/env";
import { createOrUpdateSubscriber } from "@/lib/kit/client";
import { registerSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", details: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { first_name, email, crm_used } = parsed.data;
  const id = randomUUID();
  const session_token = randomUUID();
  const created_at = new Date().toISOString();

  // Upsert by email; re-takes are explicitly allowed (guide §3.3).
  await db().execute({
    sql: `
      INSERT INTO demo_prospects (id, first_name, email, crm_used, created_at, session_token)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(email) DO UPDATE SET
        first_name    = excluded.first_name,
        crm_used      = excluded.crm_used,
        session_token = excluded.session_token
    `,
    args: [id, first_name, email, crm_used, created_at, session_token],
  });

  // Kit subscriber — non-fatal on failure.
  const subscriber = await createOrUpdateSubscriber({
    email,
    first_name,
    tags: ["demo-started", `crm:${crm_used}`],
    fields: { crm_used },
  });

  if (subscriber?.id) {
    await db().execute({
      sql: `UPDATE demo_prospects SET kit_subscriber_id = ? WHERE email = ?`,
      args: [subscriber.id, email],
    });
  }

  return NextResponse.json({
    session_token,
    agent_id: env.RETELL_AGENT_ID,
  });
}
