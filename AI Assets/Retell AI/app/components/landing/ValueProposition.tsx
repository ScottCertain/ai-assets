"use client";

import { Card, CardContent } from "@/components/ui/card";
import { threeSteps, valueProposition } from "./copy";

/**
 * ELEMENT 2 — VALUE PROPOSITION
 * "Do this, get this, here's how" via three numbered steps.
 */
export function ValueProposition() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-accent">
            {valueProposition.eyebrow}
          </p>
          <h2 className="mb-5 text-balance font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
            {valueProposition.headline}
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            {valueProposition.subhead}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {threeSteps.map((v, i) => {
            const Icon = v.icon;
            return (
              <div key={i} className="relative">
                <div className="pointer-events-none absolute -left-2 -top-4 select-none font-serif text-6xl font-normal text-secondary">
                  {v.step}
                </div>
                <Card className="relative h-full border-border bg-card transition-colors hover:border-accent/50">
                  <CardContent className="p-8 pt-10">
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="mb-3 text-lg font-medium text-foreground">
                      {v.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {v.desc}
                    </p>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
