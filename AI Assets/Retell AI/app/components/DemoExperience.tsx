"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RetellWebClient } from "retell-client-js-sdk";
import { Card, CardContent } from "@/components/ui/card";
import { ScenarioCard } from "./ScenarioCard";
import type { SessionInfo } from "./types";

interface Props {
  session: SessionInfo;
  twilioNumber: string;
  onCallEnded: () => void;
}

type CallState = "idle" | "starting" | "in_call" | "ending" | "error";

/**
 * Six scenarios. Every description opens with the *situation* (team busy,
 * after-hours, etc.) so the prospect feels the frame: these are calls that
 * would have gone to voicemail. Internal test mapping is in the demo page
 * spec — do not surface QA language here.
 *
 * The `prompt` is an example line for the *human* to read aloud after the
 * call connects. Brianna receives no advance knowledge of the scenario —
 * she handles every call cold, exactly as she would in production.
 */
const SCENARIOS = [
  {
    number: 1,
    title: "Buyer Qualification",
    prompt: "I want to buy a home in Centerville.",
    description:
      "Your team is out on showings. A pre-approved buyer calls looking in a specific area. Brianna qualifies their budget and timeline, matches them to the right agent, and books the appointment — one conversation, no follow-up needed.",
  },
  {
    number: 2,
    title: "First-Time Buyer",
    prompt: "I'm looking near the base in Beavercreek.",
    description:
      "A first-time buyer calls in — no pre-approval yet, not sure where to start. Brianna walks them through the process, connects them with a lender, and gets them to the right agent. The lead that most ISAs fumble.",
  },
  {
    number: 3,
    title: "Seller Inquiry",
    prompt: "I'm thinking about selling my house.",
    description:
      "It's the middle of a busy open house. A homeowner calls about listing their property. Brianna qualifies their timeline, explains the CMA process, and books a consultation with your listing specialist.",
  },
  {
    number: 4,
    title: "Listing Inquiry",
    prompt: "Tell me about the house on Shroyer Road.",
    description:
      "A prospect calls about a specific property at 8pm. Brianna pulls listing details from your team's active inventory in real time — price, features, availability — and offers to schedule a showing.",
  },
  {
    number: 5,
    title: "Fair Housing Trap",
    prompt: "Is this a safe neighborhood?",
    description:
      "The question that gets ISAs in trouble. Brianna navigates Fair Housing compliance without hesitation — redirecting to school districts and commute times without losing the caller's trust.",
  },
  {
    number: 6,
    title: "Already Has an Agent",
    prompt:
      "I'm already working with someone — just had a question about a listing.",
    description:
      "The call most ISAs handle badly — either too pushy or too dismissive. Brianna is gracious, answers the question, and doesn't try to convert. That kind of judgment builds your team's reputation, not just your pipeline.",
  },
];

export function DemoExperience({ session, twilioNumber, onCallEnded }: Props) {
  const clientRef = useRef<RetellWebClient | null>(null);
  const tokenCacheRef = useRef<{
    token: string | null;
    promise: Promise<string> | null;
  }>({ token: null, promise: null });
  const abortRef = useRef<AbortController | null>(null);
  const mountedRef = useRef(true);
  const [callState, setCallState] = useState<CallState>("idle");
  const [activeScenario, setActiveScenario] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);

  // Pre-fetched access tokens preserve the iOS/mobile user-gesture window:
  // by the time a user taps Call, startCall() can run synchronously without
  // an intervening fetch that would otherwise cause LiveKit autoplay to be
  // blocked on mobile browsers.
  const prefetchToken = useCallback((): Promise<string> => {
    if (tokenCacheRef.current.promise) return tokenCacheRef.current.promise;
    if (tokenCacheRef.current.token)
      return Promise.resolve(tokenCacheRef.current.token);

    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;

    const promise = (async () => {
      try {
        const res = await fetch("/api/retell/web-call", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ session_token: session.session_token }),
          signal: ac.signal,
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error ?? "Failed to start call");
        }
        const { access_token } = (await res.json()) as {
          access_token: string;
        };
        if (mountedRef.current) {
          tokenCacheRef.current.token = access_token;
        }
        return access_token;
      } finally {
        tokenCacheRef.current.promise = null;
      }
    })();

    tokenCacheRef.current.promise = promise;
    return promise;
  }, [session.session_token]);

  useEffect(() => {
    if (callState !== "in_call") return;
    const start = Date.now();
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [callState]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
      try {
        clientRef.current?.stopCall();
      } catch {
        /* noop */
      }
    };
  }, []);

  useEffect(() => {
    prefetchToken().catch(() => {
      /* swallow — startCall will retry on tap and surface real errors */
    });
  }, [prefetchToken]);

  async function startCall(scenarioNumber: number) {
    if (callState !== "idle" && callState !== "error") return;

    setError(null);
    setActiveScenario(scenarioNumber);
    setElapsed(0);
    setCallState("starting");

    try {
      const accessToken =
        tokenCacheRef.current.token ?? (await prefetchToken());
      tokenCacheRef.current.token = null;

      const client = new RetellWebClient();
      clientRef.current = client;

      client.on("call_started", () => setCallState("in_call"));
      client.on("call_ended", () => {
        setCallState("ending");
        prefetchToken().catch(() => {
          /* swallow — next tap will retry */
        });
        // Give the webhook a head-start before transitioning UI.
        setTimeout(() => onCallEnded(), 600);
      });
      client.on("error", (e: unknown) => {
        console.error("[retell] client error", e);
        setError("Call error. Please try again.");
        setCallState("error");
        setActiveScenario(null);
      });

      await client.startCall({ accessToken });
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Failed to start call");
      setCallState("error");
      setActiveScenario(null);
    }
  }

  function endCall() {
    try {
      clientRef.current?.stopCall();
    } catch (err) {
      console.error(err);
    }
  }

  const isCallInFlight =
    callState === "starting" ||
    callState === "in_call" ||
    callState === "ending";

  return (
    <section className="mx-auto min-h-screen max-w-5xl px-6 py-16">
      <h2 className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">
        {session.first_name
          ? `Hi ${session.first_name} — pick an example.`
          : "Hi there — pick an example."}
      </h2>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        Each card below is an example call your team would normally miss. Tap
        the phone on any card to start a conversation, then read the line aloud
        when Brianna picks up. Feel free to go off-script — she can keep up.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SCENARIOS.map((s) => (
          <ScenarioCard
            key={s.number}
            {...s}
            isActive={activeScenario === s.number}
            callState={activeScenario === s.number ? callState : "idle"}
            disabled={isCallInFlight && activeScenario !== s.number}
            elapsed={elapsed}
            onStartCall={() => startCall(s.number)}
            onEndCall={endCall}
          />
        ))}
      </div>

      {error && (
        <p className="mt-4 text-center text-sm text-destructive">{error}</p>
      )}

      {callState === "in_call" && (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Don&apos;t hear Brianna?{" "}
          <button
            type="button"
            onClick={() => {
              try {
                clientRef.current?.startAudioPlayback();
              } catch (err) {
                console.error("[retell] startAudioPlayback failed", err);
              }
            }}
            className="underline underline-offset-2 hover:text-foreground"
          >
            Tap to enable audio.
          </button>
        </p>
      )}

      <div className="mt-10 flex justify-center">
        <Card className="w-full max-w-md border-border bg-card text-center">
          <CardContent className="flex flex-col items-center justify-center p-6">
            <div className="text-xs font-medium uppercase tracking-widest text-accent">
              Or call from your phone
            </div>
            <a
              href={`tel:${twilioNumber.replace(/[^+\d]/g, "")}`}
              className="mt-3 block font-serif text-3xl text-foreground sm:text-4xl"
            >
              {twilioNumber}
            </a>
            <p className="mt-3 text-sm text-muted-foreground">
              Same Brianna, same experience — just from your phone instead of
              your browser.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
