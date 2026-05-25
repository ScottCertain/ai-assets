"use client";

import { costOfWaiting } from "./copy";

/**
 * ZONE 5 — NEGATIVE STAKES
 * Inbound-loss framing only. Never references outbound spend.
 */
export function CostOfWaiting() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-accent">
          {costOfWaiting.eyebrow}
        </p>
        <h2 className="mb-6 text-balance font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
          {costOfWaiting.headline}
        </h2>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          {costOfWaiting.body}
        </p>
      </div>
    </section>
  );
}
