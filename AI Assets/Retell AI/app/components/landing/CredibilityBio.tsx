"use client";

import { credibilityBio } from "./copy";

/**
 * ELEMENT 3c — CREDIBILITY (founder bio + research)
 *
 * Bio is real. The three research data points (NAR, MIT, TCPA) are real
 * published findings — keep as-is.
 */
export function CredibilityBio() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              {credibilityBio.eyebrow}
            </p>
            <h2 className="mb-6 font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
              {credibilityBio.headline}
            </h2>

            <div className="mb-8 flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-secondary font-serif text-xl text-foreground">
                S
              </div>
              <div>
                <h3 className="font-medium text-foreground">
                  {credibilityBio.founderName}
                </h3>
                <p className="mb-3 text-sm text-muted-foreground">
                  {credibilityBio.founderTitle}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {credibilityBio.founderBio}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-8">
            <p className="mb-6 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              {credibilityBio.researchEyebrow}
            </p>
            <div className="space-y-6">
              {credibilityBio.research.map((r, i) => {
                const Icon = r.icon;
                return (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{r.title}</p>
                      <p className="text-sm text-muted-foreground">{r.source}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6">
              <div>
                <div className="font-serif text-2xl text-foreground">
                  {credibilityBio.industryStat.value}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {credibilityBio.industryStat.label}
                </p>
              </div>
              <div>
                <div className="font-serif text-2xl text-accent">
                  {credibilityBio.pickedUpStat.value}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {credibilityBio.pickedUpStat.label}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
