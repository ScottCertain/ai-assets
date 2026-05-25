export type Stage = "gate" | "experience" | "debrief";

export type CrmUsed = "fub" | "sierra" | "lofty" | "other";

export interface SessionInfo {
  session_token: string;
  agent_id: string;
  first_name: string;
  crm_used: CrmUsed;
}

export interface DebriefCall {
  caller_name: string | null;
  callback_number: string | null;
  lead_type: string | null;
  assigned_agent: string | null;
  interested_property: string | null;
  timeline: string | null;
  price_range: string | null;
  preferred_areas: string | null;
  preapproval_status: string | null;
  bedroom_count: string | null;
  appointment_booked: boolean;
  appointment_datetime: string | null;
  lead_source: string | null;
  lead_priority: string | null;
  call_summary: string | null;
  call_duration_seconds: number | null;
  user_sentiment: string | null;
}

export interface DebriefResponse {
  prospect: {
    first_name: string;
    email: string;
    crm_used: CrmUsed;
  };
  call: DebriefCall | null;
  call_status: "pending" | "complete";
}
