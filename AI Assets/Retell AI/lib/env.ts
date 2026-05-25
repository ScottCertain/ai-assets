import { z } from "zod";

const schema = z.object({
  TURSO_DATABASE_URL: z.string().url(),
  TURSO_AUTH_TOKEN: z.string().min(1),

  RETELL_API_KEY: z.string().min(1),
  RETELL_AGENT_ID: z.string().min(1),
  RETELL_WEBHOOK_SECRET: z.string().min(1),

  KIT_API_KEY: z.string().min(1),
  KIT_API_BASE: z.string().url().default("https://api.kit.com/v4"),

  NEXT_PUBLIC_TWILIO_NUMBER: z.string().min(1),
  NEXT_PUBLIC_CONSULTATION_URL: z.string().url(),
});

type Env = z.infer<typeof schema>;

let cached: Env | null = null;

function load(): Env {
  if (cached) return cached;
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    console.error(
      "❌ Invalid environment variables:",
      parsed.error.flatten().fieldErrors,
    );
    throw new Error("Invalid environment variables. See .env.example.");
  }
  cached = parsed.data;
  return cached;
}

/**
 * Lazy proxy — env vars are validated on first property access, not at
 * module load. This keeps Next.js's build-time `Collecting page data`
 * pass from requiring real credentials just to compile route modules.
 */
export const env: Env = new Proxy({} as Env, {
  get(_target, prop: string) {
    return load()[prop as keyof Env];
  },
});
