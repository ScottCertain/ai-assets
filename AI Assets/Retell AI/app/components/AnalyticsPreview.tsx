"use client";

import { Card, CardContent } from "@/components/ui/card";

const HOUR_VOLUME = [
  2, 1, 1, 0, 0, 1, 3, 6, 11, 14, 16, 18, 17, 15, 13, 14, 16, 19, 17, 12, 8, 6, 4, 3,
];

const SOURCES = [
  { label: "Zillow", value: 38, color: "bg-accent" },
  { label: "Website", value: 24, color: "bg-accent/70" },
  { label: "Sign call", value: 19, color: "bg-accent/50" },
  { label: "Referral", value: 12, color: "bg-accent/35" },
  { label: "Other", value: 7, color: "bg-muted-foreground/40" },
];

const HEAT = [
  { city: "Centerville", pct: 92 },
  { city: "Kettering", pct: 78 },
  { city: "Beavercreek", pct: 64 },
  { city: "Oakwood", pct: 51 },
  { city: "Bellbrook", pct: 33 },
];

function Stat({
  label,
  value,
  caption,
}: {
  label: string;
  value: string;
  caption?: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-secondary/40 p-4">
      <div className="text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 font-serif text-3xl text-foreground">{value}</div>
      {caption && (
        <div className="mt-1 text-xs text-muted-foreground">{caption}</div>
      )}
    </div>
  );
}

export function AnalyticsPreview() {
  const maxHour = Math.max(...HOUR_VOLUME);
  const totalSource = SOURCES.reduce((a, s) => a + s.value, 0);

  return (
    <Card className="border-border bg-card">
      <CardContent className="p-6">
        <h3 className="font-serif text-xl font-normal text-foreground">
          Analytics Preview
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          What a team sees after one month of PickedUp handling their calls.
          These figures are illustrative — the live numbers come from your real
          call data.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat label="Appointment set rate" value="34%" caption="vs 8% industry avg" />
          <Stat label="Avg response time" value="<15s" caption="vs 15h industry avg" />
          <Stat label="Calls handled" value="247" caption="last 30 days" />
          <Stat label="After-hours captured" value="38%" caption="of total volume" />
        </div>

        {/* Hour-of-day chart */}
        <div className="mt-8">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">
            Call volume by hour
          </div>
          <div className="mt-3 flex h-32 items-end gap-1">
            {HOUR_VOLUME.map((v, h) => (
              <div
                key={h}
                className="flex-1 rounded-t bg-accent/70"
                style={{ height: `${(v / maxHour) * 100}%` }}
                title={`${h}:00 — ${v} calls`}
              />
            ))}
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
            <span>12a</span>
            <span>6a</span>
            <span>12p</span>
            <span>6p</span>
            <span>11p</span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Source ROI */}
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">
              Lead source ROI
            </div>
            <div className="mt-3 space-y-2">
              {SOURCES.map((s) => {
                const pct = Math.round((s.value / totalSource) * 100);
                return (
                  <div key={s.label}>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{s.label}</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded bg-secondary/60">
                      <div
                        className={`h-full ${s.color}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Geographic heat */}
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">
              Buyer interest by city
            </div>
            <div className="mt-3 space-y-2">
              {HEAT.map((h) => (
                <div key={h.city}>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{h.city}</span>
                    <span>{h.pct}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded bg-secondary/60">
                    <div
                      className="h-full bg-accent"
                      style={{ width: `${h.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
