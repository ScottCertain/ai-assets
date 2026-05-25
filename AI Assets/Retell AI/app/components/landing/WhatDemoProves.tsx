"use client";

import { Card, CardContent } from "@/components/ui/card";
import { whatDemoProves, whatDemoProvesCards } from "./copy";

/**
 * WHAT THE DEMO PROVES — experiential proof section.
 * Mirrors ValueProposition layout with three icon cards.
 */
export function WhatDemoProves() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-accent">
            {whatDemoProves.eyebrow}
          </p>
          <h2 className="mb-5 text-balance font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
            {whatDemoProves.headline}
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            {whatDemoProves.subhead}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {whatDemoProvesCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <Card
                key={i}
                className="h-full border-border bg-card transition-colors hover:border-accent/50"
              >
                <CardContent className="p-8">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="mb-3 text-lg font-medium text-foreground">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {card.desc}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
