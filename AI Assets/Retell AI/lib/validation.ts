import { z } from "zod";

export const crmEnum = z.enum(["fub", "sierra", "lofty", "other"]);
export type CrmUsed = z.infer<typeof crmEnum>;

export const registerSchema = z.object({
  first_name: z.string().trim().min(1).max(80),
  email: z.string().trim().toLowerCase().email(),
  crm_used: crmEnum,
});
export type RegisterInput = z.infer<typeof registerSchema>;

// Retell post-call webhook payload (only the fields we care about).
// Retell sends multiple event types; we only act on `call_analyzed`.
export const retellWebhookSchema = z.object({
  event: z.string(),
  call: z
    .object({
      call_id: z.string(),
      from_number: z.string().nullish(),
      duration_ms: z.number().nullish(),
      call_status: z.string().nullish(),
      call_successful: z.boolean().nullish(),
      metadata: z.record(z.unknown()).nullish(),
      call_analysis: z
        .object({
          call_summary: z.string().nullish(),
          user_sentiment: z.string().nullish(),
          custom_analysis_data: z.record(z.unknown()).nullish(),
        })
        .nullish(),
    })
    .passthrough(),
});
export type RetellWebhookPayload = z.infer<typeof retellWebhookSchema>;
