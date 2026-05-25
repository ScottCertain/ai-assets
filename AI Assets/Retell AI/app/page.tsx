"use client";

import { useState } from "react";
import { Debrief } from "./components/Debrief";
import { DemoExperience } from "./components/DemoExperience";
import { Landing } from "./components/landing/Landing";
import type { SessionInfo, Stage } from "./components/types";

const TWILIO_NUMBER = process.env.NEXT_PUBLIC_TWILIO_NUMBER ?? "(555) 555-0100";
const CONSULTATION_URL =
  process.env.NEXT_PUBLIC_CONSULTATION_URL ?? "https://pickedup.us/consult";

export default function Page() {
  const [stage, setStage] = useState<Stage>("gate");
  const [session, setSession] = useState<SessionInfo | null>(null);

  return (
    <main className="min-h-screen">
      {stage === "gate" && (
        <Landing
          onComplete={(s) => {
            setSession(s);
            setStage("experience");
            window.scrollTo(0, 0);
          }}
        />
      )}

      {stage === "experience" && session && (
        <DemoExperience
          session={session}
          twilioNumber={TWILIO_NUMBER}
          onCallEnded={() => {
            setStage("debrief");
            window.scrollTo(0, 0);
          }}
        />
      )}

      {stage === "debrief" && session && (
        <Debrief session={session} consultationUrl={CONSULTATION_URL} />
      )}
    </main>
  );
}
