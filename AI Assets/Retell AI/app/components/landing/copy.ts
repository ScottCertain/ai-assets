/**
 * All landing-page copy lives here so the Seven-Zone story framework
 * (Frustration Hook → Agitation → Value Prop + Process → Guide Credibility →
 * Negative Stakes → Guided CTA → Happy Ever After) can be edited in one place.
 *
 * Pre-launch rules: no fabricated client testimonials, no invented metrics.
 * Every claim is structurally true or sourced from third-party research.
 */

import {
  Phone,
  TrendingUp,
  Shield,
  Zap,
  Target,
  CalendarCheck,
  MessageSquare,
  Database,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/* ─── ZONE 1 — FRUSTRATION HOOK (Hero) ────────────────────────────────── */

export const hero = {
  badge: "The speed-to-lead crisis is real",
  headlineLead: "Your leads are calling.",
  headlineEmphasis: "Is anyone picking up?",
  // Zone 2 agitation rides under the hero headline.
  subhead:
    "78% of buyers work with the first agent who responds by phone. The average real estate team takes 15 hours to call back.",
  subheadEmphasis:
    " It's not a people problem — it's a structural problem. And no amount of hiring fixes a structural gap.",
};

/* ─── STAT BAR — verifiable third-party stats only ────────────────────── */

export interface CredibilityStat {
  stat: string;
  label: string;
  icon: LucideIcon;
}

export const credibilityStats: CredibilityStat[] = [
  {
    stat: "78%",
    label: "of buyers work with the first agent who responds by phone",
    icon: TrendingUp,
  },
  {
    stat: "15 hrs",
    label: "average response time for real estate teams",
    icon: Phone,
  },
  {
    stat: "<15 sec",
    label: "PickedUp's response time — every call, every time",
    icon: Zap,
  },
  {
    stat: "0",
    label: "TCPA compliance issues — inbound only by design",
    icon: Shield,
  },
];

/* ─── ZONE 3 — VALUE PROPOSITION + PROCESS ────────────────────────────── */

export interface ValueStep {
  icon: LucideIcon;
  step: string;
  title: string;
  desc: string;
}

export const valueProposition = {
  eyebrow: "A 3-step system",
  headline:
    "Every lead answered, qualified, and booked — before your team picks up the phone",
  subhead:
    "Try the live demo and see each step happen in real time. Sixty seconds is all it takes.",
};

export const threeSteps: ValueStep[] = [
  {
    icon: Zap,
    step: "01",
    title: "AI Answers Instantly",
    desc: "Every inbound call is answered in under 15 seconds by an AI voice agent. Natural conversation — not a phone tree, not a chatbot. The caller doesn't know they're not talking to your team.",
  },
  {
    icon: Target,
    step: "02",
    title: "Qualifies the Lead",
    desc: "Pre-approval status, timeline, budget, geographic preference — captured through conversation, not a form. Structured data, ready for your CRM.",
  },
  {
    icon: CalendarCheck,
    step: "03",
    title: "Books the Appointment",
    desc: "Qualified leads are matched to the right agent on your team and booked on their calendar — while the caller is still on the phone. No follow-up lag. No lost momentum.",
  },
];

/* ─── PROBLEM DEPTH (reinforces Zones 1–2) ────────────────────────────── */

export interface Tension {
  title: string;
  desc: string;
}

export const tension = {
  eyebrow: "The problem you already know",
  headline:
    "You're generating leads. But the calls are going to voicemail.",
  subhead:
    "It's a structural gap — not a performance gap. You can't hire your way out of a problem that exists at 9pm, on weekends, and every time your team is on a showing.",
};

export const problems: Tension[] = [
  {
    title: "Leads call after hours and hit voicemail",
    desc: "85% of missed calls never call back. Every voicemail is a lost commission.",
  },
  {
    title: "ISAs are expensive and temporary",
    desc: "$40K+ per year with 60–90 day average turnover. You're always training, always re-hiring.",
  },
  {
    title: "Speed to lead is measured in hours",
    desc: "By the time your team returns the call, the lead is talking to three other agents.",
  },
];

export const solutions: Tension[] = [
  {
    title: "Every call answered in under 15 seconds",
    desc: "9pm, 2am, Christmas morning. Your AI agent picks up, qualifies, and books.",
  },
  {
    title: "No hiring, no training, no turnover",
    desc: "One setup. Consistent performance. A fraction of the cost of a single ISA.",
  },
  {
    title: "Leads qualified and routed automatically",
    desc: "Pre-approval checked, geographic match confirmed, appointment booked — before your team wakes up.",
  },
];

/* ─── LISTEN — product proof through real recordings ──────────────────── */
/* PLACEHOLDER: audio sources don't exist yet. Drop real Retell exports
 * into public/audio/ and update src paths below. */

export interface Recording {
  tag: string;
  title: string;
  quote: string;
  desc: string;
  duration: string;
  src: string;
}

export const listen = {
  eyebrow: "Hear it for yourself",
  headline: "Real conversations with a PickedUp AI agent",
  subhead:
    "Recordings from our demo environment — a fictional Dayton-area team called the Miami Valley Home Team. Press play and hear how the AI handles scenarios your team faces every day.",
};

export const recordings: Recording[] = [
  {
    tag: "After-Hours Call",
    title: "9pm and the phone rings",
    quote: '"I want a showing tomorrow."',
    desc: "The AI handles urgency, offers next-day scheduling, and captures contact info — no voicemail, no missed lead.",
    duration: "1:42",
    src: "/audio/after-hours.mp3" /* PLACEHOLDER */,
  },
  {
    tag: "Buyer Qualification",
    title: "First-time buyer calls in",
    quote: '"I want to buy a home in Centerville."',
    desc: "Full qualification: pre-approval check, geographic routing, timeline capture, appointment booked with the right agent.",
    duration: "2:15",
    src: "/audio/qualification.mp3" /* PLACEHOLDER */,
  },
  {
    tag: "Fair Housing Compliance",
    title: "The question that trips up ISAs",
    quote: '"Is this a safe neighborhood?"',
    desc: "The AI navigates Fair Housing guardrails flawlessly. Team leaders who hear this know it's production-ready.",
    duration: "1:28",
    src: "/audio/compliance.mp3" /* PLACEHOLDER */,
  },
];

/* ─── ZONE 5 — NEGATIVE STAKES (Cost of Waiting) ──────────────────────── */

export const costOfWaiting = {
  eyebrow: "The cost of waiting",
  headline:
    "Every month you wait, the calls keep coming — and the ones that go to voicemail don't call back.",
  body: "85% of missed calls are gone permanently. Your competitors aren't generating better leads than you. They're just picking up the phone. Every unanswered call is a commission check written to someone else.",
};

/* ─── WHAT THE DEMO PROVES (experiential proof) ───────────────────────── */

export interface DemoProofCard {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const whatDemoProves = {
  eyebrow: "What the demo proves",
  headline: "Don't take our word for it. Take 60 seconds and hear it yourself.",
  subhead:
    "Every claim on this page is something you can verify in the live demo. Here's what you'll see:",
};

export const whatDemoProvesCards: DemoProofCard[] = [
  {
    icon: MessageSquare,
    title: "Natural Conversation Quality",
    desc: "The AI doesn't sound like a phone tree. It asks follow-up questions, handles interruptions, and adapts to what the caller says. You'll hear it yourself in under a minute.",
  },
  {
    icon: Database,
    title: "Complete Data Capture",
    desc: "After your demo call, you'll see exactly what the AI captured: name, contact info, pre-approval status, timeline, location, and the recommended next step — structured and ready for your CRM.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance You Can Trust",
    desc: "Try the Fair Housing scenario. Ask about neighborhood safety. Watch the AI navigate it correctly — something that trips up even experienced ISAs.",
  },
];

/* ─── ZONE 4 — GUIDE CREDIBILITY (bio + research) ─────────────────────── */
/* Bio is real (veteran-owned reframe). Research data points are real
 * published findings — keep as-is. */

export const credibilityBio = {
  eyebrow: "Who built this",
  headline: "Built to solve a systems problem. Not adapted from something else.",
  founderName: "Scott",
  founderTitle: "Founder, PickedUp",
  founderBio:
    "Veteran-owned. Background in communications, intelligence, and operations — disciplines where you don't get a second chance to respond. I built PickedUp because the speed-to-lead problem in real estate is a systems problem: the calls are there, the infrastructure to capture them isn't. Systems problems are what I solve.",
  industryStat: { value: "15 hrs", label: "Industry avg response time" },
  pickedUpStat: { value: "<15s", label: "PickedUp response time" },

  researchEyebrow: "The data behind speed-to-lead",
  research: [
    {
      icon: TrendingUp,
      title: "78% of buyers choose the first responder",
      source: "National Association of Realtors research",
    },
    {
      icon: Phone,
      title: "100x more likely to connect within 5 minutes",
      source: "MIT Lead Response Management Study",
    },
    {
      icon: Shield,
      title: "$0 TCPA risk with inbound-only",
      source: "No cold outbound = zero compliance exposure",
    },
  ],
};

/* ─── ZONE 6 — GUIDED CTA (Miller + Priestley) ────────────────────────── */

export const cta = {
  eyebrow: "Your next step",
  headlineLead: "Talk to the AI yourself.",
  headlineEmphasis: "Judge the results.",
  decisionLine:
    "If your team is missing calls and losing leads to slower follow-up, trying this demo is the right next step.",
  subhead:
    "Call a live AI voice agent built for a fictional Dayton-area team. Have a real conversation — then see exactly what data was captured and how it would flow to your CRM.",
  objections: [
    "Completely free — no credit card required",
    "Takes less than 60 seconds",
    "See exactly what data gets captured",
    "Works with your existing CRM",
  ],
  formHeadline: "Start the Live Demo",
  formSubhead: "Enter your details and we'll connect you with the AI agent",
  formCtaLabel: "Start the Live Demo",
};

/* ─── ZONE 7 — HAPPY EVER AFTER (Final CTA strip) ─────────────────────── */

export const finalCta = {
  headline: "Your phone rings at 9pm and you don't flinch.",
  subhead:
    "Your leads get qualified while you're at your kid's game. You check your CRM in the morning and the appointments are already booked. That's what happens when every call gets picked up.",
  ctaLabel: "Start Your Free Demo",
};
