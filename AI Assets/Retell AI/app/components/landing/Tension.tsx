"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { problems, solutions, tension } from "./copy";

/**
 * Problem / solution tension. Reinforces the frustration hook by naming the
 * pain explicitly, then resolving it with the PickedUp solution column.
 */
export function Tension() {
  return (
    <section className="border-y border-border bg-card px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            {tension.eyebrow}
          </p>
          <h2 className="mb-5 text-balance font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
            {tension.headline}
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            {tension.subhead}
          </p>
        </div>

        <div className="grid gap-16 md:grid-cols-2 lg:gap-24">
          <div>
            <p className="mb-6 text-xs font-medium uppercase tracking-widest text-destructive">
              Current reality
            </p>
            <div className="space-y-6">
              {problems.map((p, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                    <XCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-medium text-foreground">
                      {p.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-6 text-xs font-medium uppercase tracking-widest text-accent">
              With PickedUp
            </p>
            <div className="space-y-6">
              {solutions.map((s, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-medium text-foreground">
                      {s.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
