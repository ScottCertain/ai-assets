import { createClient, type Client } from "@libsql/client";
import { z } from "zod";

const dbEnvSchema = z.object({
  TURSO_DATABASE_URL: z.string().url(),
  TURSO_AUTH_TOKEN: z.string().min(1),
});

let client: Client | null = null;

export function db(): Client {
  if (!client) {
    const parsed = dbEnvSchema.safeParse(process.env);
    if (!parsed.success) {
      console.error(
        "❌ Invalid Turso environment variables:",
        parsed.error.flatten().fieldErrors,
      );
      throw new Error(
        "Missing Turso config. Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in .env.local.",
      );
    }
    client = createClient({
      url: parsed.data.TURSO_DATABASE_URL,
      authToken: parsed.data.TURSO_AUTH_TOKEN,
    });
  }
  return client;
}
