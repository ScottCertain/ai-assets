"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import type { CrmUsed } from "./types";

interface Props {
  defaultCrm: CrmUsed;
}

type TabKey = "fub" | "sierra" | "lofty";

const TABS: { key: TabKey; label: string; tagline: string }[] = [
  {
    key: "fub",
    label: "Follow Up Boss",
    tagline:
      "FUB has smart summaries. PickedUp makes the call that creates the summary.",
  },
  {
    key: "sierra",
    label: "Sierra Interactive",
    tagline: "Sierra texts your leads. PickedUp talks to them.",
  },
  {
    key: "lofty",
    label: "Lofty",
    tagline: "Lofty chats with leads online. PickedUp picks up the phone.",
  },
];

const FIELD_MAP: { picked: string; mapped: Record<TabKey, string> }[] = [
  {
    picked: "caller_name",
    mapped: {
      fub: "person.name",
      sierra: "lead.full_name",
      lofty: "contact.name",
    },
  },
  {
    picked: "callback_number",
    mapped: {
      fub: "person.phones[0]",
      sierra: "lead.phone",
      lofty: "contact.phone",
    },
  },
  {
    picked: "lead_type",
    mapped: {
      fub: "person.stage",
      sierra: "lead.type",
      lofty: "contact.tag",
    },
  },
  {
    picked: "assigned_agent",
    mapped: {
      fub: "person.assignedTo",
      sierra: "lead.owner",
      lofty: "contact.assigned_user",
    },
  },
  {
    picked: "interested_property",
    mapped: {
      fub: "person.notes",
      sierra: "lead.property_of_interest",
      lofty: "contact.property",
    },
  },
  {
    picked: "timeline",
    mapped: {
      fub: "person.customFields.timeline",
      sierra: "lead.timeline",
      lofty: "contact.timeframe",
    },
  },
  {
    picked: "preapproval_status",
    mapped: {
      fub: "person.customFields.preapproval",
      sierra: "lead.financing",
      lofty: "contact.financing_status",
    },
  },
  {
    picked: "appointment_datetime",
    mapped: {
      fub: "appointment.startTime",
      sierra: "appointment.scheduled_at",
      lofty: "appointment.start",
    },
  },
  {
    picked: "lead_priority",
    mapped: {
      fub: "person.tags[hot|warm|cold]",
      sierra: "lead.priority",
      lofty: "contact.priority",
    },
  },
];

function normalizeDefault(crm: CrmUsed): TabKey {
  return crm === "other" ? "fub" : crm;
}

export function CrmTabs({ defaultCrm }: Props) {
  return (
    <Card className="border-border bg-card">
      <CardContent className="p-6">
        <h3 className="font-serif text-xl font-normal text-foreground">
          CRM Integration Preview
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Here&rsquo;s how the data above maps to your CRM&rsquo;s native fields.
        </p>

        <Tabs defaultValue={normalizeDefault(defaultCrm)} className="mt-5">
          <TabsList>
            {TABS.map((t) => (
              <TabsTrigger key={t.key} value={t.key}>
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {TABS.map((tab) => (
            <TabsContent key={tab.key} value={tab.key}>
              <div className="overflow-hidden rounded-lg border border-border">
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-4 bg-secondary/50 px-4 py-2 text-xs uppercase tracking-wider text-muted-foreground">
                  <span>PickedUp field</span>
                  <span></span>
                  <span>{tab.label} field</span>
                </div>
                {FIELD_MAP.map((row) => (
                  <div
                    key={row.picked}
                    className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-4 border-t border-border px-4 py-3 text-sm"
                  >
                    <code className="text-accent">{row.picked}</code>
                    <span className="text-muted-foreground">→</span>
                    <code className="text-foreground">
                      {row.mapped[tab.key]}
                    </code>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm italic text-muted-foreground">
                {tab.tagline}
              </p>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
