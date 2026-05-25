"use client";

import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hero } from "./copy";

/**
 * ZONE 1 — FRUSTRATION HOOK
 * Names the problem in the user's own words. Zone 2 agitation rides
 * directly under the headline as the subhead.
 */
export function Hero() {
  return (
    <section className="px-6 pb-8 pt-28">
      <div className="mx-auto max-w-4xl text-center">
        {/* Crisis badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
          <Zap className="h-4 w-4" />
          {hero.badge}
        </div>

        {/* Frustration hook */}
        <h1 className="mb-6 text-balance font-serif text-4xl font-normal leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          {hero.headlineLead}{" "}
          <span className="italic text-accent">{hero.headlineEmphasis}</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {hero.subhead}
          <span className="font-medium text-foreground">
            {hero.subheadEmphasis}
          </span>
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Button
            asChild
            size="xl"
            className="gap-2 rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <a href="#demo">
              Try the Live Demo Free
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          {/* "Hear It First" hidden until real recordings land in /public/audio/
          <Button
            asChild
            variant="outline"
            size="xl"
            className="gap-2 rounded-full"
          >
            <a href="#listen">
              <Play className="h-4 w-4" />
              Hear It First
            </a>
          </Button>
          */}
        </div>
      </div>
    </section>
  );
}
