import { env } from "@/lib/env";

/**
 * Thin wrapper over Kit's v4 API.
 *
 * All methods log on failure but never throw — Kit being down must NOT
 * 500 the webhook handler (Retell would retry and we'd double-write the
 * call row in Turso).
 *
 * Custom fields expected to exist in Kit (created manually in the Kit UI):
 *   - crm_used (text)
 *   - lead_type_tested (text)
 *   - call_duration_seconds (number)
 *   - assigned_agent (text)
 *   - appointment_booked (text)
 *   - demo_completed_date (date)
 */

type KitFields = Record<string, string | number | null | undefined>;

async function kitFetch(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json");
  headers.set("X-Kit-Api-Key", env.KIT_API_KEY);

  return fetch(`${env.KIT_API_BASE}${path}`, { ...init, headers });
}

export interface CreateOrUpdateSubscriberInput {
  email: string;
  first_name: string;
  tags: string[];
  fields?: KitFields;
}

export interface KitSubscriber {
  id: string;
}

export async function createOrUpdateSubscriber(
  input: CreateOrUpdateSubscriberInput,
): Promise<KitSubscriber | null> {
  try {
    const res = await kitFetch("/subscribers", {
      method: "POST",
      body: JSON.stringify({
        email_address: input.email,
        first_name: input.first_name,
        fields: input.fields ?? {},
        tags: input.tags,
      }),
    });

    if (!res.ok) {
      console.error("[kit] createOrUpdateSubscriber failed", res.status, await safeText(res));
      return null;
    }

    const json = (await res.json()) as { subscriber?: { id?: string | number } };
    const id = json.subscriber?.id;
    return id != null ? { id: String(id) } : null;
  } catch (err) {
    console.error("[kit] createOrUpdateSubscriber threw", err);
    return null;
  }
}

export async function updateSubscriberFields(
  subscriberId: string,
  fields: KitFields,
): Promise<void> {
  try {
    const res = await kitFetch(`/subscribers/${encodeURIComponent(subscriberId)}`, {
      method: "PUT",
      body: JSON.stringify({ fields }),
    });
    if (!res.ok) {
      console.error("[kit] updateSubscriberFields failed", res.status, await safeText(res));
    }
  } catch (err) {
    console.error("[kit] updateSubscriberFields threw", err);
  }
}

export async function fireEvent(
  email: string,
  eventName: string,
  payload: Record<string, unknown> = {},
): Promise<void> {
  try {
    const res = await kitFetch("/events", {
      method: "POST",
      body: JSON.stringify({
        event_name: eventName,
        email_address: email,
        ...payload,
      }),
    });
    if (!res.ok) {
      console.error("[kit] fireEvent failed", res.status, await safeText(res));
    }
  } catch (err) {
    console.error("[kit] fireEvent threw", err);
  }
}

async function safeText(res: Response): Promise<string> {
  try {
    return await res.text();
  } catch {
    return "<no body>";
  }
}
