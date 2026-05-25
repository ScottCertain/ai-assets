"use client";

import { Play } from "lucide-react";

/**
 * The "4x conversion multiplier" video block.
 *
 * PLACEHOLDER: this is a static thumbnail with no real video. Replace with a
 * real explainer that mirrors all four landing-page elements (Hook → Value
 * Prop → Credibility → CTA) before launch.
 */
export function VideoSection() {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="group relative aspect-video cursor-pointer overflow-hidden rounded-2xl border border-border bg-foreground/5">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform group-hover:scale-110">
              <Play className="ml-1 h-8 w-8" fill="currentColor" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Watch How PickedUp Works
              </p>
              <p className="text-xs text-muted-foreground">90 seconds</p>
            </div>
            <div className="rounded bg-foreground/80 px-2 py-1 text-xs text-background">
              1:30
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
