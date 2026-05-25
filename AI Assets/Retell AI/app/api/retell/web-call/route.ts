import { NextResponse } from "next/server";
import { z } from "zod";
import { env } from "@/lib/env";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bodySchema = z.object({
  session_token: z.string().uuid(),
});

/**
 * Creates a Retell web call on behalf of the browser, passing the
 * session_token through as call metadata so the post-call webhook can
 * link the call back to the demo_prospects row.
 *
 * Returns the access_token the browser SDK needs to start the call.
 */
export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const res = await fetch("https://api.retellai.com/v2/create-web-call", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.RETELL_API_KEY}`,
    },
    body: JSON.stringify({
      agent_id: env.RETELL_AGENT_ID,
      metadata: { session_token: parsed.data.session_token },
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error("[retell] create-web-call failed", res.status, text);
    return NextResponse.json(
      { error: "Failed to create web call" },
      { status: 502 },
    );
  }

  const data = (await res.json()) as {
    access_token?: string;
    call_id?: string;
  };

  if (!data.access_token) {
    return NextResponse.json(
      { error: "Retell did not return an access_token" },
      { status: 502 },
    );
  }

  return NextResponse.json({
    access_token: data.access_token,
    call_id: data.call_id,
  });
}
