# Transcript Processor

A Claude Skill that turns a video or audio transcript into a structured executive summary tailored to your content type, intent, and depth.

**Version:** 1.0.0
**Made by:** [Encoded](https://encoded.studio)

---

## What this does

You paste a transcript with a short preamble specifying what kind of content it is and what you want to extract. The Skill produces a structured markdown summary — thesis, key takeaways, notable quotes, frameworks, actionable practices, decision rules, verification notes, mental model summary — calibrated to the lens you specified.

This Skill processes **one transcript per run**. It handles solo presentations, interviews, panels, tutorials, and hybrid formats. It supports five distinct intents (Learning, Framework Extraction, Content Sourcing, Implementation, Exploration), three depth settings (Concise, Standard, Comprehensive), and two output modes (Merged or Separate documents).

If you need to combine multiple sources into a unified framework, use the **Synthesis Engine**. If you're processing written prose instead of spoken transcripts, use the **Prose Processor**. If you want to triage transcript quality before processing, use the **Transcript Quality Check**. All available at [encoded.studio](https://encoded.studio).

---

## Design philosophy

This Skill is intent-led. Its primary job is to ensure your intention is fully understood before producing a summary — because the highest-quality summary comes from a clearly-stated intention, not from the model's best guess about what you might want.

If you submit a transcript without a preamble, the walkthrough clarifies your intention through a short conversation. If your intention is already clear, the direct preamble path lets you skip the walkthrough entirely. Either path arrives at the same place: a summary produced from a fully-understood intention rather than from inference.

The walkthrough surfaces relevant context (from the transcript, from memory, from prior conversation) and invites you to confirm, redirect, or supply something different. It never silently pre-populates fields from context you didn't explicitly invoke.

---

## Quick start

There are two ways to use the Skill, both supported equally:

### Path A — Conversational walkthrough (easiest for first-time use)

1. **Install.** Load `transcript-processor.skill` into your Claude environment.
2. **Paste your transcript** with no preamble and say "process this transcript."
3. **Answer the walkthrough questions** — the Skill asks you what kind of content it is, what you want to get out of it, what your focus is, and how deep you want the analysis. Each question takes one or two seconds to answer.
4. **The Skill confirms the assembled preamble and processes.** Output appears in your conversation as a downloadable markdown file.

This path is the fastest way to get started and doesn't require you to learn the preamble format first.

### Path B — Direct preamble (faster once you know the format)

1. **Install.** Load `transcript-processor.skill` into your Claude environment.
2. **Open `prompts/preamble-template.md`** in this package. Copy the template.
3. **Fill in the bracketed fields:**
   - Content type (Solo / Interview / Panel / Tutorial / Hybrid)
   - Intention (one or more of: Learning, Framework extraction, Content sourcing, Implementation, Exploration)
   - Context (the specific focus or application you care about)
   - Depth (Concise / Standard / Comprehensive — defaults to Standard)
   - Output mode (Merged / Separate — defaults to Merged)
4. **Paste your transcript** inside the `<transcript>` tags.
5. **Submit.** End your message with "Process the transcript." The Skill runs immediately, no walkthrough.

This path is faster once you're proficient and want to skip the walkthrough.

For a step-by-step walkthrough with three worked examples from real processing sessions, see `prompts/preamble-examples.md`.

---

## When to use which configuration

The four most common configurations are documented in `prompts/common-patterns.md`:

1. **Comprehensive Multi-Intent Merged** — the kitchen-sink configuration for high-priority sources you want fully analyzed in one document
2. **Comprehensive Multi-Intent Separate** — when you want independently-complete documents per lens
3. **Single-Intent Deep Dive** — when you only care about one angle (often Framework Extraction)
4. **Quick Pass** — for triaging whether a source deserves deeper processing

When in doubt, start with the Quick Pass to see what the transcript contains, then run a Comprehensive pass if it's worth the deeper treatment.

---

## Package contents

```
transcript-processor/
├── SKILL.md                          The Skill definition Claude loads
├── README.md                         This file
├── CHANGELOG.md                      Version history
├── references/
│   └── transcript-variants.md        Variant sections by content type and intent
└── prompts/
    ├── preamble-template.md          Blank canonical template
    ├── preamble-examples.md          Three worked examples
    ├── field-reference.md            Definitive reference for every field
    └── common-patterns.md            Four pre-built configurations
```

---

## Updates and versioning

This Skill is delivered as a single packaged artifact. The `.skill` file contains everything you need to use the product. Modifying the files inside the package is not supported.

When a new version of the Transcript Processor ships, you'll get a notification in your Encoded library. The new version may include refinements to the prompts, processing logic, or output format. To benefit from the updates, download the new `.skill` file and install it in place of the previous version on your own schedule.

If you'd like a custom version of this Skill tailored to specific content types, domain vocabulary, or workflow needs, that's available as a separate custom-work engagement. Reach out via the Encoded contact form to discuss.

---

## Support

Questions, edge cases, or feedback: reach out via the Encoded contact form at [encoded.studio](https://encoded.studio).

This Skill is provided as-is. You have a perpetual license to use, modify, and adapt it for your own work and your clients' work. You do not have a license to resell or redistribute it.
