"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  href: string;
  durationSeconds?: number | null;
}

export function ConsultationCta({ href, durationSeconds }: Props) {
  const body = durationSeconds
    ? `Brianna saved this lead in ${durationSeconds} seconds. How many did your team lose to voicemail this week? Book a 15-minute walkthrough and we\u2019ll show you the rollout.`
    : "You just experienced what your callers would experience. Now book a 15-minute walkthrough and we\u2019ll show you the rollout.";

  return (
    <div className="rounded-2xl bg-accent px-6 py-12 text-center text-accent-foreground">
      <h3 className="font-serif text-2xl font-normal sm:text-3xl">
        Want this for your team?
      </h3>
      <p className="mx-auto mt-3 max-w-2xl text-accent-foreground/80">
        {body}
      </p>
      <Button
        asChild
        size="xl"
        className="mt-6 gap-2 rounded-full bg-background text-foreground hover:bg-background/90"
      >
        <a href={href} target="_blank" rel="noreferrer">
          Book a Consultation
          <ArrowRight className="h-4 w-4" />
        </a>
      </Button>
    </div>
  );
}
