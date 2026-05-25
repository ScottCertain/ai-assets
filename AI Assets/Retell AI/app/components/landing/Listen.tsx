"use client";

import { Card, CardContent } from "@/components/ui/card";
import { AudioPlayer } from "./AudioPlayer";
import { listen, recordings } from "./copy";

/**
 * Product proof — three short call recordings demonstrating real scenarios.
 *
 * PLACEHOLDER: audio sources don't exist yet. AudioPlayer fails soft until
 * the files land in /public/audio/.
 */
export function Listen() {
  return (
    <section id="listen" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            {listen.eyebrow}
          </p>
          <h2 className="mb-5 text-balance font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
            {listen.headline}
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            {listen.subhead}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {recordings.map((r, i) => (
            <Card
              key={i}
              className="overflow-hidden border-border bg-card transition-colors hover:border-foreground/20"
            >
              <CardContent className="p-0">
                <div className="p-6 pb-4">
                  <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    {r.tag}
                  </p>
                  <h3 className="mb-2 font-medium text-foreground">{r.title}</h3>
                  <p className="mb-3 text-sm italic text-muted-foreground">
                    {r.quote}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground/80">
                    {r.desc}
                  </p>
                </div>
                <div className="px-6 pb-6">
                  <AudioPlayer src={r.src} duration={r.duration} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
