-- PickedUp.Live demo schema (Phase 3.1)

CREATE TABLE IF NOT EXISTS demo_prospects (
  id                TEXT PRIMARY KEY,
  first_name        TEXT NOT NULL,
  email             TEXT NOT NULL UNIQUE,
  crm_used          TEXT NOT NULL CHECK (crm_used IN ('fub', 'sierra', 'lofty', 'other')),
  created_at        TEXT NOT NULL,
  kit_subscriber_id TEXT,
  session_token     TEXT NOT NULL UNIQUE
);

CREATE INDEX IF NOT EXISTS idx_demo_prospects_session_token
  ON demo_prospects(session_token);

CREATE TABLE IF NOT EXISTS demo_calls (
  id                     TEXT PRIMARY KEY, -- Retell call_id
  email                  TEXT,
  caller_name            TEXT,
  callback_number        TEXT,
  lead_type              TEXT,
  assigned_agent         TEXT,
  interested_property    TEXT,
  timeline               TEXT,
  price_range            TEXT,
  preferred_areas        TEXT,
  preapproval_status     TEXT,
  bedroom_count          TEXT,
  appointment_booked     INTEGER,
  appointment_datetime   TEXT,
  lead_source            TEXT,
  lead_priority          TEXT,
  call_summary           TEXT,
  call_duration_seconds  INTEGER,
  call_successful        INTEGER,
  user_sentiment         TEXT,
  created_at             TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_demo_calls_email ON demo_calls(email);
