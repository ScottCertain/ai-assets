"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnalyticsPreview } from "./AnalyticsPreview";
import { ConsultationCta } from "./ConsultationCta";
import { CrmTabs } from "./CrmTabs";
import { LeadCard } from "./LeadCard";
import type { DebriefResponse, SessionInfo } from "./types";

interface Props {
  session: SessionInfo;
  consultationUrl: string;
}

const POLL_INTERVAL_MS = 2000;
const POLL_TIMEOUT_MS = 30_000;

export function Debrief({ session, consultationUrl }: Props) {
  const [data, setData] = useState<DebriefResponse | null>(null);
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const start = Date.now();

    async function poll() {
      try {
        const res = await fetch(
          `/api/demo/debrief?token=${encodeURIComponent(session.session_token)}`,
          { cache: "no-store" },
        );
        if (res.ok) {
          const json = (await res.json()) as DebriefResponse;
          if (!cancelled) setData(json);
          if (json.call_status === "complete") return;
        }
      } catch (err) {
        console.error("[debrief] poll error", err);
      }

      if (Date.now() - start > POLL_TIMEOUT_MS) {
        if (!cancelled) setTimedOut(true);
        return;
      }
      if (!cancelled) setTimeout(poll, POLL_INTERVAL_MS);
    }

    poll();
    return () => {
      cancelled = true;
    };
  }, [session.session_token]);

  if (!data || data.call_status === "pending") {
    return (
      <section className="mx-auto min-h-screen max-w-2xl px-6 py-24">
        <Card className="border-border bg-card">
          <CardContent className="flex flex-col items-center gap-4 p-12 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
            <h2 className="font-serif text-3xl font-normal tracking-tight">
              Analyzing your call…
            </h2>
            <p className="text-muted-foreground">
              We&rsquo;re pulling the structured data Brianna captured. This
              usually takes a few seconds.
            </p>
            {timedOut && (
              <Button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-2 rounded-full"
              >
                Refresh
              </Button>
            )}
          </CardContent>
        </Card>
      </section>
    );
  }

  const call = data.call!;
  const firstName = call.caller_name?.trim().split(/\s+/)[0] ?? null;
  const durationSec = call.call_duration_seconds;

  const headline = call.appointment_booked
    ? `Brianna booked ${firstName ? `${firstName}\u2019s` : "the"} appointment${
        durationSec ? ` in ${durationSec} seconds` : ""
      }.`
    : `Brianna ${firstName ? `captured ${firstName}\u2019s call` : "captured this call"}${
        durationSec ? ` in ${durationSec} seconds` : ""
      }.`;

  return (
    <section className="mx-auto min-h-screen max-w-5xl px-6 py-16">
      <h2 className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">
        {headline}
      </h2>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        That call would have been a voicemail your team wouldn&rsquo;t hear for
        hours. Most callers don&rsquo;t leave one. They tap the next listing
        and the lead is gone.
      </p>

      <div className="mt-12 space-y-10">
        <LeadCard call={call} />
        <CrmTabs defaultCrm={data.prospect.crm_used} />
        <AnalyticsPreview />
        <ConsultationCta
          href={consultationUrl}
          durationSeconds={durationSec}
        />
      </div>
    </section>
  );
}
