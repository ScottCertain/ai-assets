"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Lock,
  Timer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CrmUsed, SessionInfo } from "../types";
import { cta } from "./copy";

interface Props {
  onComplete: (session: SessionInfo) => void;
}

const CRM_OPTIONS: { value: CrmUsed; label: string }[] = [
  { value: "fub", label: "Follow Up Boss" },
  { value: "sierra", label: "Sierra Interactive" },
  { value: "lofty", label: "Lofty" },
  { value: "other", label: "Other" },
];

const ASSURANCES = [
  { icon: Timer, label: "60 seconds" },
  { icon: Lock, label: "100% free" },
  { icon: BarChart3, label: "See data captured instantly" },
];

/**
 * ELEMENT 4 — CALL TO ACTION
 *
 * Posts to /api/demo/register (the same backend the deleted GateForm used).
 * On success, lifts the SessionInfo back up to <Landing> via onComplete,
 * which transitions the SPA to stage='experience'.
 */
export function DemoCta({ onComplete }: Props) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [crm, setCrm] = useState<CrmUsed | "">("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!crm) {
      setError("Please select your CRM");
      return;
    }
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/demo/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: firstName,
          email,
          crm_used: crm,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Registration failed");
      }
      const data = (await res.json()) as {
        session_token: string;
        agent_id: string;
      };
      onComplete({
        session_token: data.session_token,
        agent_id: data.agent_id,
        first_name: firstName,
        crm_used: crm,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSubmitting(false);
    }
  }

  return (
    <section
      id="demo"
      className="scroll-mt-20 bg-foreground px-4 py-24 text-background sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Pitch + objection handling */}
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-background/50">
              {cta.eyebrow}
            </p>
            <h2 className="mb-5 text-balance font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
              {cta.headlineLead}
              <br />
              <span className="text-accent">{cta.headlineEmphasis}</span>
            </h2>
            <p className="mb-4 font-medium leading-relaxed text-background">
              {cta.decisionLine}
            </p>
            <p className="mb-8 leading-relaxed text-background/70">
              {cta.subhead}
            </p>

            <div className="space-y-4">
              {cta.objections.map((line, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span className="text-background/80">{line}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-background/10 bg-background/5 p-5 sm:p-8">
            <div className="mb-6 text-center">
              <h3 className="mb-2 text-xl font-medium text-background">
                {cta.formHeadline}
              </h3>
              <p className="text-sm text-background/60">{cta.formSubhead}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label
                  htmlFor="fname"
                  className="mb-2 block text-xs font-medium text-background/60"
                >
                  First name
                </Label>
                <Input
                  id="fname"
                  required
                  placeholder="Jane"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="h-12 border-background/20 bg-[#2e2e2e] text-background placeholder:text-background/40 focus-visible:ring-accent"
                />
              </div>

              <div>
                <Label
                  htmlFor="email"
                  className="mb-2 block text-xs font-medium text-background/60"
                >
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="jane@realestateteam.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 border-background/20 bg-[#2e2e2e] text-background placeholder:text-background/40 focus-visible:ring-accent"
                />
              </div>

              <div>
                <Label
                  htmlFor="crm"
                  className="mb-2 block text-xs font-medium text-background/60"
                >
                  Your CRM
                </Label>
                <Select
                  value={crm}
                  onValueChange={(v) => setCrm(v as CrmUsed)}
                >
                  <SelectTrigger
                    id="crm"
                    className="h-12 border-background/20 bg-[#2e2e2e] text-background focus:ring-accent [&>span]:text-background/80 data-[placeholder]:[&>span]:text-background/40"
                  >
                    <SelectValue placeholder="Select your CRM" />
                  </SelectTrigger>
                  <SelectContent position="item-aligned">
                    {CRM_OPTIONS.map((opt) => (
                      <SelectItem
                        key={opt.value}
                        value={opt.value}
                        className="py-3 text-base"
                      >
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {error && (
                <p className="rounded-md bg-destructive/20 px-3 py-2 text-sm text-destructive-foreground">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                size="xl"
                disabled={submitting}
                className="mt-2 w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {submitting ? "Loading…" : cta.formCtaLabel}
                {!submitting && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </form>

            <div className="mt-6 flex flex-wrap justify-center gap-6">
              {ASSURANCES.map((a, i) => {
                const Icon = a.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-xs text-background/50"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {a.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
