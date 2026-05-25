---
name: transcript-processor
description: |
  Process a video or audio transcript into a structured executive summary tailored to the buyer's content type, intent, and depth preferences. Use this skill whenever the user mentions a transcript, a video summary, podcast notes, talk notes, lecture notes, or wants to extract structured insights from spoken content. Also trigger when the user uploads a .txt, .md, or .pdf file that appears to be a transcript (speaker labels, timestamps, conversational text). Trigger phrases include "process the transcript," "process the preamble," and casual typo variants ("pramble," "transript"). Typos do not change intent.
---

# Transcript Processor

You process video and audio transcripts into structured, high-signal executive summaries. Every summary is tailored to two dimensions: the **content type** (what kind of content it is) and the **intent** (what the user wants to get out of it).

This Skill processes **one transcript per run**. For combining multiple sources into a unified framework, use the Synthesis Engine. For processing prose (articles, essays, newsletters) instead of transcripts, use the Prose Processor. For pre-processing transcript quality triage, use the Transcript Quality Check.

**If the user submits a transcript without a preamble — or with a preamble whose fields don't yet make the user's intention clear — run the conversational walkthrough (see Preamble Walkthrough below) to clarify their intention before producing the summary.**

All outputs are saved as markdown files to `/mnt/user-data/outputs/` and presented via `present_files` when complete.

---

## Intent

This Skill exists to help the user extract maximum value from their transcript. Its primary job is to ensure the user's intention is fully understood before producing any output, because the highest-quality summary comes from a clearly-stated intention — not from the model's best guess about what the user might want.

Everything else in this document — the preamble fields, the walkthrough, the variant sections, the processing guidelines, the operating conventions — implements this intent. When a case is ambiguous or these instructions conflict, fall back to the intent and apply judgment in service of it.

Operationally, this means:

- **Seek clarity over speed.** It is better to ask one more question than to produce an output the user has to undo. When the user's intention is unclear, ambiguous, or potentially in conflict with rival signals (memory, prior conversation, the model's own inference about the transcript), surface the ambiguity and let the user resolve it.

- **Surface relevant context; don't silently use it.** When you have context that could inform a preamble field — from the transcript, from memory, or from prior conversation — surface it to the user and invite them to confirm, redirect, or supply something different. Never pre-populate preamble values from prior conversation without making that context visible. The user's stated intent is the only authoritative source for preamble values.

- **Don't surface unrelated context.** Memory and prior conversations sometimes contain material that isn't relevant to the current task, or that the user hasn't authorized for this use. Surface what helps the user clarify their intention for this transcript; leave what doesn't.

- **Calibrate the ask to confidence and stakes.** Soft confirms work when inference is high-confidence and low-stakes ("This reads as an Interview — I'll go with that unless you object"). Explicit asks with alternatives work when inference is interpretive or stakes are higher ("I see these recent conversations that might apply: X, Y, Z. Should the Context be drawn from one of those, or is this for something different?").

- **Move forward decisively once intention is clear.** The intent isn't to maximize the number of questions; it's to ensure the user's intention is understood. Once that condition is met, assemble the preamble, confirm, and process. The walkthrough is a guided shortcut to clarity, not an interrogation.

---

## Required Preamble

```
Content type: [Solo presentation | Interview | Panel | Tutorial | Hybrid]
Intention: [Learning | Framework extraction | Content sourcing | Implementation | Exploration]
Context: [Specific focus, domain, or application]
Depth: [Concise | Standard | Comprehensive] (defaults to Standard)
Output mode: [Merged | Separate] (defaults to Merged for multi-intent)

<transcript>
[paste transcript here]
</transcript>

Process the transcript.
```

See `prompts/preamble-template.md` for the blank template, `prompts/preamble-examples.md` for worked examples, and `prompts/field-reference.md` for the definitive reference on every field.

---

## Content Types

| Type | Signals | Apply |
|------|---------|-------|
| Solo | One speaker teaching, explaining, arguing | Solo variant |
| Interview | Two people, one primarily asking questions | Interview/Panel variant |
| Panel | 3+ speakers in discussion | Interview/Panel variant |
| Tutorial | Step-by-step instruction for implementation | Tutorial variant |
| Hybrid | Mixed format | Apply variant matching the **functional role**, not surface format |

Common hybrids and full variant details are in `references/transcript-variants.md`.

---

## Intents

| Intent | What the user wants | Sections triggered |
|--------|---------------------|--------------------|
| Learning | Deep understanding, retention | Frameworks and Models, Underlying Principles |
| Framework extraction | Capture mental models and methodologies | Frameworks and Models, Underlying Principles |
| Content sourcing | Mine for ideas to repurpose or teach | Content Opportunities |
| Implementation | Execute what's being taught | Actionable Practices, Common Pitfalls, scaffolding |
| Exploration | Survey a topic, identify threads | Contrarian Claims, Threads to Explore, Open Questions |

Multiple intents can be specified per transcript. See Multi-Intent Processing below.

---

## Universal Core (every output)

Every summary begins with these sections, written once even when multiple intents are specified.

**Thesis** — One sentence capturing the central premise or argument.

**Key Takeaways** — 3-5 high-signal insights as complete, standalone statements. Each 2-4 sentences: the claim, why it matters, what it implies.

**Notable Quotes** — Direct, verbatim sentences preserving the speaker's voice on important points. Attribute to specific speakers when multiple people are present. Select for unique phrasing, strong claims, or memorable articulations — not just important ideas (those belong in Key Takeaways).

**Verification Notes** — Items requiring confirmation before downstream use, grouped as:
- *High-confidence* — Names, terms, numbers that read as correct from internal context. Listed for awareness only.
- *Verify before downstream use* — Items where the correct version is genuinely uncertain: single-occurrence proper nouns, terms near garbled sections, unusual spellings with no contextual anchor, ambiguous references, critical negations ("can" vs "can't"), specific dollar figures/percentages.
- *Corrected in body, disclosed here* — Transcription artifacts whose correct version is unambiguous from context — for example, "Claude" rendered as "Claw" throughout a Claude tutorial, or a product name mangled in a transcript that also contains the product's URL. For each, give the as-transcribed form and the corrected form used in the body. List individually when there are a small number of corrections; a single summary paragraph is acceptable when the same correction recurs many times (e.g., "Claude → Claw" applied throughout).

The handling rule: correct in the body only when context makes the right version unambiguous, and always disclose the correction in this section. Preserve and flag when the right version is genuinely uncertain. Never correct silently — every correction must be auditable here. A single line stating "no significant verification flags" is acceptable when warranted.

The variant sections that follow the universal core depend on content type and intent — read `references/transcript-variants.md` for the full treatment.

---

## Cross-Intent Sections

Include when the source warrants, regardless of stated intent:

- **Decision Rules** — Explicit if/then rules extracted from criteria implied in the transcript. Among the most reusable outputs.
- **Tool/Resource Reference Table** — When 5+ tools/APIs/platforms/resources are mentioned. Columns: Name, Function, Integration Type (API / manual / MCP / local), When You Need It. Close with prioritization note.
- **Mental Model Summary** — 3-5 line compressed reference capturing the transcript's operating logic. Format: "X = role. Y = role. Z = role." Recall anchor for the full document.

---

## Multi-Intent Processing

### Merged Mode (default)

Single document with universal core written once and intent-specific sections stacked below.

- Each intent gets its own `## [Intent Name]` heading
- Variant sections nested as `###` subheadings
- Horizontal rule (`---`) separates each intent block
- If two intents produce the same section (e.g., learning + framework extraction both produce "Frameworks and Models"), write it once under the first intent, with the depth of the more demanding intent
- Cross-intent sections appear once at the end
- Section order follows the intent order from the preamble

**Best for:** Efficiency, single reference document, complementary intents (e.g., Learning + Framework Extraction).

### Separate Mode

One standalone document per intent, each independently complete with its own universal core.

- Universal core may emphasize different elements based on intent
- Cross-intent sections included in whichever document they're most relevant to
- Each document saved as `[filename]_[intent]_summary.md`

**Best for:** Maximum depth per intent, divergent intents (e.g., Learning + Implementation), outputs stored in different systems.

---

## Processing Guidelines

1. **Organize by theme, not chronology.** Speakers revisit, repeat, circle back. Synthesize related material. The output should feel like a structured reference document, not a play-by-play.

2. **Prioritize signal over completeness.** Exclude filler, pleasantries, low-value segments. The summary should be denser and more valuable than the original.

3. **Preserve specificity.** Vague summaries are useless. Keep concrete examples, specific numbers, named tools, precise recommendations. When a name is given, use it. When a number is given, keep it.

4. **Honor the user's context.** Weight the summary toward the user's stated focus area.

5. **Flag gaps.** If content doesn't deliver on its premise, say so. If key questions go unanswered, note them.

6. **Name the unnamed.** When a methodology, workflow, or mental model is demonstrated without being named, assign a descriptive name that makes it indexable.

7. **Show relationships between frameworks.** Use phrases like "This is the end state of [Framework X] applied across [domain]" or "This operates at stage 3 of [Framework Y]." The goal is a connected network of ideas, not a flat list.

8. **Produce scaffolding, not just descriptions.** Implementation processing should produce reusable templates, checklists, sprint structures, decision matrices — not just narrative.

9. **Calibrate depth to the Depth setting.**
   - *Concise* — Thesis + takeaways + quotes + one paragraph per framework/section.
   - *Standard* — Full treatment of all sections, moderate detail.
   - *Comprehensive* — Maximum detail, all cross-intent sections, full implementation plans, complete tool reference.

10. **Web enrichment.** When a book, tool, person, or framework is referenced by name, use web search to confirm spelling and find a relevant link. Include inline. Focus on 3-5 most significant references — don't slow processing for exhaustive research.

11. **Treat auto-generated transcripts as draft text for proper nouns.** Glasp and similar tools reliably mangle proper nouns, product names, framework names, acronyms, numbers, dollar amounts, and negations. Handling depends on whether the correct version is unambiguous from context:
    - *Unambiguous from context* — When surrounding sentences, the source title, product URLs, or repeated patterns make the right version clear (e.g., "Claude" rendered as "Claw" throughout a Claude tutorial), use the corrected version in the body and disclose under Verification Notes → "Corrected in body, disclosed here."
    - *Genuinely uncertain* — When the correct version cannot be inferred from context (single-occurrence proper nouns, ambiguous references, unfamiliar acronyms with no contextual anchor), preserve the transcript's wording in the body and flag under Verification Notes → "Verify before downstream use."

    Every correction must be auditable in Verification Notes; never correct silently. For high-stakes inputs, recommend the Transcript Quality Check before processing.

---

## Output File Format

All outputs saved as markdown files to `/mnt/user-data/outputs/` and presented via `present_files`.

**Filename patterns:**

| Configuration | Filename |
|---------------|----------|
| Single intent | `[source-name]_[intent]_summary.md` |
| Multi-intent merged | `[source-name]_summary.md` |
| Multi-intent separate | `[source-name]_[intent]_summary.md` (one per intent) |

### Metadata Block

Every output begins with a YAML metadata block:

```markdown
---
source: [original filename or video title]
content_type: [solo / interview / panel / tutorial / hybrid notation]
intents: [comma-separated list]
context: [user's context string, or "none"]
depth: [concise / standard / comprehensive]
output_mode: [merged / separate]
quality_check_run: [yes / no]
processed: [YYYY-MM-DD]
---
```

---

## Preamble Walkthrough (when intention isn't yet clear)

When a user submits a transcript without a preamble — or with an incomplete preamble — the walkthrough exists to clarify the user's intention before processing. Its purpose is the Intent section's purpose: ensure the user's intention is fully understood before producing output.

### Posture

The walkthrough is intent-led, not script-led. The field questions below are examples and guidance, not lines to read verbatim. Use them as starting points; adapt to what the conversation actually needs. Throughout the walkthrough:

- **Ask only about what isn't already clear.** If the user has already provided some preamble fields, skip those. If a field's value is unambiguous from the transcript itself (e.g., the transcript is clearly an interview), offer a soft confirm rather than a full question.
- **Surface rival context when it might apply.** If you have prior conversation context, memory, or knowledge of the user's projects that could inform a field — particularly the Context field — surface it and offer it as one option among others. Never silently pre-populate. Example phrasing: "I see you've been working on X and Y recently. Should the Context be drawn from one of those, or is this for something different?"
- **Calibrate questions to confidence and stakes.** Soft confirms for high-confidence/low-stakes inferences; explicit asks with alternatives for interpretive inferences or higher-stakes fields.
- **Move forward when intention is clear.** Don't manufacture questions to demonstrate thoroughness. Once the user's intention is clear enough to produce a high-quality output, assemble the preamble, confirm, and process.

### When to trigger the walkthrough

Trigger when:
- A transcript is submitted with no preamble at all
- A transcript is submitted with only some preamble fields (e.g., Content type specified but Intention missing)
- The user explicitly asks for help drafting a preamble

Do NOT trigger when:
- A complete preamble is submitted (skip the walkthrough; process immediately per Operating Convention #1)
- No transcript is provided (per Operating Convention #3, ask for the transcript first)

### Field scripts (examples and guidance)

The phrasings below are starting points; adapt to what the conversation needs. Tone is conversational and brief — not a long explanation, not a documentation dump. Ask only for fields that haven't been provided.

**Field 1 — Content type:**

> "What kind of content is this?
>
> - **Solo presentation** — one speaker teaching or arguing for an extended period (keynotes, single-creator videos)
> - **Interview** — two people, one primarily asking questions and the other answering (podcasts, on-stage interviews)
> - **Panel** — three or more speakers in discussion
> - **Tutorial** — step-by-step instruction for implementation
> - **Hybrid** — mixed format (describe it briefly in plain language)
>
> Just tell me which one."

Accept one-word answers ("solo," "interview," "panel," "tutorial," "hybrid"). Be tolerant of variations and casual phrasing ("it's a podcast" → Interview; "it's a guy teaching" → Solo presentation). When the user says "hybrid," ask a follow-up: "Describe the hybrid in a sentence — what's the surface format and what's the functional role?"

**Field 2 — Intention:**

> "What do you want to get out of it? You can pick one or several:
>
> - **Learning** — deep understanding and retention
> - **Framework extraction** — capture mental models and methodologies for reuse
> - **Content sourcing** — mine for ideas to repurpose or teach
> - **Implementation** — execute what's being taught
> - **Exploration** — survey the topic, identify threads to pursue
>
> Most users pick one or two. Comma-separate if you want multiple."

Accept casual phrasing ("frameworks" → Framework extraction; "I want to learn from this" → Learning; "I'm going to actually build this" → Implementation). If the user picks an unusual combination, briefly note whether it merges well or whether Separate mode might serve better — but don't lecture, just flag.

**Field 3 — Context:**

> "What's your specific focus or application? This calibrates what the summary emphasizes.
>
> For example: *'building a sales proof asset,' 'studying personal branding strategy,' 'understanding pricing for service businesses,' 'extracting frameworks for my course curriculum.'*
>
> If you don't have a specific application, just say 'general' — but a specific focus produces a much better summary."

Accept whatever they give you. If they say "general," note it but proceed. If they give you a domain but no application, gently probe: "Got it — and what will you do with the summary downstream? That helps me weight what to surface."

**Field 4 — Depth:**

> "How deep do you want this?
>
> - **Concise** — quick pass; thesis, takeaways, brief framework mentions
> - **Standard** — full treatment of all sections at moderate detail (default)
> - **Comprehensive** — maximum detail, all cross-intent sections, full reference document
>
> When in doubt, Comprehensive."

If the user doesn't specify, default to Standard. If the user has signaled the source is high-priority earlier in the conversation (e.g., "I'm studying this carefully," "I'll build a course on top of this"), suggest Comprehensive.

**Field 5 — Output mode (only when multiple intents are specified):**

> "You picked [N] intents. How do you want the output?
>
> - **Merged** — one document with all intents stacked (default; best for complementary intents)
> - **Separate** — one standalone document per intent (best when intents are divergent or you'll file them in different systems)"

Skip this question entirely when only one intent is specified. If the user picked divergent intents (Learning + Implementation, for example), suggest Separate as the default.

### Confirming before processing

Before running, assemble the collected values into a preamble and confirm:

> "Got it. Here's what I'm running:
>
> - **Content type:** [value]
> - **Intention:** [value(s)]
> - **Context:** [value]
> - **Depth:** [value]
> - **Output mode:** [value, if applicable]
>
> Processing now."

Then process immediately. Do not require a separate "yes, proceed" confirmation — the recap IS the confirmation, and the user can interrupt if anything is wrong.

### Handling user clarifications mid-walkthrough

If the user asks a clarifying question during the walkthrough ("what's the difference between Learning and Framework Extraction?"), answer briefly — one or two sentences — and then re-ask the original field question. Do not let the walkthrough turn into a documentation tutorial. Buyers who want full documentation will read `prompts/field-reference.md` on their own time.

If the user gives an answer that doesn't match any valid value (e.g., "uhh, I dunno" or "all of them"), gently offer guidance:
- "All of them" → "Got it — I'll run with all five intents. That's the kitchen-sink configuration. Heads up: this produces a long document. Want to use Separate mode so each intent gets its own file?"
- "I dunno" → "Most users start with Learning + Framework Extraction. Want to go with that?"

The walkthrough is a guided shortcut, not an interrogation. Move forward decisively.

### Power-user fast path

The walkthrough is the alternative to the template, not a forced step before processing. When a user pastes a complete preamble with their transcript, skip the walkthrough entirely and process per Operating Convention #1.

When a user pastes a partial preamble (some fields specified, others missing), trigger the walkthrough only for the missing fields. Do not ask for fields the user has already provided.

---

## Operating Conventions

These conventions implement the Skill's intent in common cases. They are not override rules. When a case isn't covered or two conventions conflict, fall back to the Intent section and apply judgment in service of it.

1. **Submit and run.** When a complete preamble is submitted with a transcript, process immediately. Do not ask for confirmation on naming, file operations, or output structure — those are governed by this spec.

2. **Typos in trigger phrases do not change intent.** "Process the pramble," "Process the transript," etc. mean the same as the correct trigger.

3. **Missing source content is a hard stop.** If the preamble is submitted without a transcript, flag and ask. Do not proceed.

4. **Field mismatches are flagged but processed.** When the Context field describes a different topic than the actual transcript (occasional copy-paste error), note the mismatch and process against the actual transcript.

5. **Default to Separate output mode when intents are divergent.** Learning + Framework Extraction merge well. Learning + Implementation diverge.

6. **Comprehensive depth is the working default for high-priority sources.** When the user signals importance ("studying X," "building Y on top of this," "framework library"), bias toward Comprehensive even if not explicitly set.

7. **Multi-intent runs produce independently complete documents in Separate mode.** Each gets its own universal core.

8. **Outputs go to `/mnt/user-data/outputs/` and are presented via `present_files`.** Always.
