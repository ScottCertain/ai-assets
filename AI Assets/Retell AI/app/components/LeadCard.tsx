"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { DebriefCall } from "./types";

interface Props {
  call: DebriefCall;
}

function priorityStyle(priority: string | null): {
  label: string;
  className: string;
} {
  const p = (priority ?? "").toLowerCase();
  if (p.startsWith("hot")) {
    return {
      label: "Hot",
      className: "bg-destructive/15 text-destructive ring-destructive/30",
    };
  }
  if (p.startsWith("warm")) {
    return {
      label: "Warm",
      className: "bg-amber-100 text-amber-800 ring-amber-300",
    };
  }
  if (p.startsWith("cold")) {
    return {
      label: "Cold",
      className: "bg-sky-100 text-sky-800 ring-sky-300",
    };
  }
  return {
    label: priority ?? "—",
    className: "bg-secondary text-muted-foreground ring-border",
  };
}

function isEmpty(value: string | number | null | undefined): boolean {
  return value == null || value === "" || value === "N/A";
}

function Field({
  label,
  value,
}: {
  label: string;
  value: string | number | null | undefined;
}) {
  if (isEmpty(value)) return null;
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 text-sm text-foreground">{String(value)}</div>
    </div>
  );
}

function formatAppointment(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function LeadCard({ call }: Props) {
  const priority = priorityStyle(call.lead_priority);
  const appointmentLabel = call.appointment_booked
    ? (formatAppointment(call.appointment_datetime) ?? "Booked")
    : null;

  return (
    <Card className="border-border bg-card">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-normal text-foreground">
            Captured for your CRM
          </h3>
          {!isEmpty(call.lead_priority) && (
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold uppercase ring-1 ring-inset",
                priority.className,
              )}
            >
              {priority.label}
            </span>
          )}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
          <Field label="Caller name" value={call.caller_name} />
          <Field label="Phone" value={call.callback_number} />
          <Field label="Lead type" value={call.lead_type} />
          <Field label="Assigned agent" value={call.assigned_agent} />
          <Field label="Preferred areas" value={call.preferred_areas} />
          <Field label="Property interest" value={call.interested_property} />
          <Field label="Timeline" value={call.timeline} />
          <Field label="Price range" value={call.price_range} />
          <Field label="Pre-approval" value={call.preapproval_status} />
          <Field label="Bedrooms" value={call.bedroom_count} />
          <Field label="Lead source" value={call.lead_source} />
          <Field label="Appointment" value={appointmentLabel} />
        </div>

        {call.call_summary && (
          <div className="mt-6 rounded-lg border border-border bg-secondary/50 p-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">
              Summary
            </div>
            <p className="mt-2 text-sm text-foreground">{call.call_summary}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
