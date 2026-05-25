"use client";

import { Loader2, Phone, PhoneOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type CallState = "idle" | "starting" | "in_call" | "ending" | "error";

interface Props {
  number: number;
  title: string;
  prompt: string;
  description: string;
  isActive: boolean;
  callState: CallState;
  disabled: boolean;
  elapsed: number;
  onStartCall: () => void;
  onEndCall: () => void;
}

export function ScenarioCard({
  number,
  title,
  prompt,
  description,
  isActive,
  callState,
  disabled,
  elapsed,
  onStartCall,
  onEndCall,
}: Props) {
  return (
    <Card
      className={cn(
        "h-full border-border bg-card transition-colors",
        isActive && "border-accent ring-1 ring-accent",
        disabled && "opacity-50",
      )}
    >
      <CardContent className="flex h-full flex-col p-5">
        <div className="flex items-baseline gap-3">
          <span className="text-sm font-semibold text-accent">#{number}</span>
          <h3 className="text-lg font-medium text-foreground">{title}</h3>
        </div>
        <p className="mt-2 text-sm italic text-muted-foreground">
          &ldquo;{prompt}&rdquo;
        </p>
        <p className="mt-2 text-sm text-muted-foreground/80">{description}</p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            Example script
          </span>
          {renderControl()}
        </div>
      </CardContent>
    </Card>
  );

  function renderControl() {
    if (isActive && callState === "starting") {
      return (
        <span className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Connecting…
        </span>
      );
    }
    if (isActive && callState === "in_call") {
      return (
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-foreground">
            {formatTime(elapsed)}
          </span>
          <Button
            type="button"
            size="sm"
            variant="destructive"
            onClick={onEndCall}
            className="rounded-full"
          >
            <PhoneOff className="h-4 w-4" />
            End
          </Button>
        </div>
      );
    }
    if (isActive && callState === "ending") {
      return (
        <span className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Wrapping up…
        </span>
      );
    }
    return (
      <Button
        type="button"
        size="sm"
        onClick={onStartCall}
        disabled={disabled}
        className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
        aria-label={`Start call for ${title}`}
      >
        <Phone className="h-4 w-4" />
        Call
      </Button>
    );
  }
}

function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}
