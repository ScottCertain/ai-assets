# Transcript Processor — Field Reference

The definitive reference for every preamble field. When the worked examples don't answer your question, this does.

---

## `Content type` (required)

What kind of transcript this is. Determines which variant sections appear in the output.

| Value | When to use |
|-------|-------------|
| **Solo presentation** | One speaker teaching, explaining, or arguing for an extended period. Keynotes, monologues, single-creator videos. |
| **Interview** | Two people, where one is primarily asking questions and the other is primarily answering. Podcasts, on-stage interviews. |
| **Panel** | Three or more speakers in discussion, with no single dominant authority. |
| **Tutorial** | Step-by-step instruction for implementation. Tool walkthroughs, build-in-public videos, recipe-style content. |
| **Hybrid** | Mixed format. Always pair Hybrid with a parenthetical explanation: `Hybrid (interview structure, solo function — guest teaches while host reacts)`. |

### How to handle hybrids

Many transcripts don't cleanly fit one category. The rule: apply the variant that matches the **functional role**, not the surface format.

Common patterns:

- **Interview structure, solo function** — One person dominates with extended teaching; the other reacts or asks brief questions. → Apply Solo variant. Attribute quotes to specific speakers.
- **Solo structure, tutorial function** — Concept teaching with embedded step-by-step demonstrations. → Apply Solo variant but include Implementation sections regardless of stated intent.
- **Panel structure, interview function** — Multiple speakers, but one is the clear subject-matter authority. → Apply Interview/Panel variant, weight Perspectives toward the authority.

When in doubt, describe the hybrid in plain language and the processor will calibrate.

---

## `Intention` (required)

What you want to get out of the transcript. Determines which variant sections are produced. Multiple intents allowed — comma-separate them.

| Intent | What you want | Sections produced |
|--------|---------------|-------------------|
| **Learning** | Deep understanding, retention | Frameworks and Models, Underlying Principles |
| **Framework extraction** | Capture mental models and methodologies for reuse | Frameworks and Models, Underlying Principles |
| **Content sourcing** | Mine for ideas to repurpose, teach, or adapt | Content Opportunities |
| **Implementation** | Execute what's being taught | Actionable Practices, Common Pitfalls, scaffolding (workflow specs, sprint structures, checklists) |
| **Exploration** | Survey a topic, identify threads to pursue | Contrarian or Novel Claims, Threads to Explore, Open Questions |

### Multi-intent guidance

When two intents produce the same section, it's written once under the first intent that triggers it, with the depth of the more demanding intent.

Common pairings:

- **Learning + Framework Extraction** — Pairs cleanly. Use Merged mode.
- **Framework Extraction + Implementation** — Pairs well for tools you'll build on top of. Merged mode is fine.
- **Learning + Implementation** — Divergent intents (one wants depth of understanding, the other wants execution). Consider Separate mode.
- **All four intents** — Comprehensive depth in Separate mode produces four standalone documents. Comprehensive in Merged produces one very long document.

---

## `Context` (optional but strongly recommended)

The specific focus, domain, or application you care about. The processor weights the summary toward this lens.

### What good context looks like

- *"Studying the world's best minds in personal branding to build my own brand"*
- *"Building a canonical framework library for use as a sales proof asset"*
- *"Need the technical setup steps, not the philosophy"*
- *"Focused on pricing strategy for service businesses"*
- *"Looking for contrarian takes on content marketing"*

### What weak context looks like

- *"Marketing"* — too broad
- *"Interested in this topic"* — no application stated
- (blank) — produces generic output

### Why this matters

Without context, the processor doesn't know whether to weight the output toward your existing knowledge, your application domain, or what you'll do with the summary downstream. With it, the output is targeted.

---

## `Depth` (optional, defaults to Standard)

How much detail the output should contain.

| Depth | What you get | When to use |
|-------|-------------|-------------|
| **Concise** | Thesis + Key Takeaways + Notable Quotes + one paragraph per framework/section | Quick passes on lower-priority content; triage of whether a source is worth deeper processing |
| **Standard** *(default)* | Full treatment of all sections triggered by your intents, with moderate detail | The everyday workhorse setting; appropriate for most use cases |
| **Comprehensive** | Maximum detail; all cross-intent sections (Decision Rules, Tool Reference, Mental Model Summary); full implementation plans and sprint structures where applicable | High-priority sources, framework library inputs, content you'll teach to others or build on top of |

When in doubt, use Comprehensive. The marginal token cost is small; the marginal information gain is meaningful.

---

## `Output mode` (optional, defaults to Merged)

Only relevant when multiple intents are specified.

| Mode | What you get |
|------|--------------|
| **Merged** *(default)* | Single document with universal core written once, intent-specific sections stacked below |
| **Separate** | One standalone document per intent, each independently complete with its own universal core |

### Filename patterns

- Merged: `[source-name]_summary.md`
- Separate: `[source-name]_[intent]_summary.md` (one file per intent)

### Choosing the right mode

Use Merged when:
- Intents are complementary (Learning + Framework Extraction)
- You want one canonical document
- You'll read the output in a single sitting

Use Separate when:
- Intents are divergent (Learning + Implementation)
- You want maximum depth per intent
- Different intents will be filed in different knowledge systems

---

## Metadata block in the output

Every output begins with a YAML metadata block that records the preamble values:

```markdown
---
source: [original filename or video title]
content_type: [your Content type value]
intents: [your Intention list]
context: [your Context string, or "none"]
depth: [your Depth value]
output_mode: [your Output mode value]
quality_check_run: [yes / no]
processed: [YYYY-MM-DD]
---
```

The `quality_check_run` field defaults to `no`. If you ran the Transcript Quality Check workflow before processing, you can include `Quality check run: yes` in the preamble and the processor will integrate the findings into Verification Notes.
