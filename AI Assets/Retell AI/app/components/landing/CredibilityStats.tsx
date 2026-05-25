"use client";

import { credibilityStats } from "./copy";

/**
 * ELEMENT 3a — CREDIBILITY (data / statistics)
 *
 * PLACEHOLDER: every number here is fictional. Replace before launch.
 */
export function CredibilityStats() {
  return (
    <div className="border-y border-border bg-card px-6 py-10">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
        {credibilityStats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="text-center">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                <Icon className="h-5 w-5 text-foreground" />
              </div>
              <div className="font-serif text-3xl font-normal tracking-tight text-foreground">
                {s.stat}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {s.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
