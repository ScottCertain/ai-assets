"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { finalCta } from "./copy";

export function FinalCta() {
  return (
    <section className="bg-accent px-6 py-16 text-accent-foreground">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-4 font-serif text-2xl font-normal tracking-tight sm:text-3xl">
          {finalCta.headline}
        </h2>
        <p className="mb-8 text-accent-foreground/80">{finalCta.subhead}</p>
        <Button
          asChild
          size="xl"
          className="gap-2 rounded-full bg-background text-foreground hover:bg-background/90"
        >
          <a href="#demo">
            {finalCta.ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </section>
  );
}
