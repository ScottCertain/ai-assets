import { Retell } from "retell-sdk";

/**
 * Verify a Retell webhook signature using the official SDK helper.
 *
 * Retell signs webhooks with HMAC-SHA256 using your API key as the secret,
 * over `body + timestamp`, and emits the result in a `v=<timestamp>,d=<digest>`
 * header. The SDK helper handles the format parsing and a 5-minute timestamp
 * window check.
 */
export function verifyRetellSignature(
  rawBody: string,
  signature: string | null,
  secret: string,
): boolean {
  if (!signature) return false;
  return Retell.verify(rawBody, secret, signature);
}
