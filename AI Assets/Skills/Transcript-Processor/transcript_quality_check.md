# Transcript Quality Check Template

Use this template when you want to triage a transcript before running it through the standard processor or synthesis workflow. This is a distinct workflow — run it when you're suspicious of transcript quality, when the content is high-stakes, or when proper nouns and numbers matter to your downstream use.

This workflow only **flags** items for verification. It does not "clean" or "correct" the transcript. An LLM cannot reliably correct transcription errors without source audio — attempting to do so introduces confident-looking hallucinated corrections, which is worse than the original noise. The job here is to surface what to verify, not to verify it.

Copy and complete this when running a quality check:

```
Content type: [Solo presentation | Interview | Panel | Tutorial | Hybrid]
Concerns: [Optional — what you're suspicious about: accents, technical terms, multiple speakers, specific names/numbers that matter, audio conditions]
Downstream use: [Framework extraction | Synthesis input | Implementation | Exploration | Other]
Depth: [Concise | Standard] (optional — defaults to Concise; Standard adds inline location markers)

<transcript>
[paste transcript here]
</transcript>

Run health check.
```

---

## Field Reference

**Content type** — Same definitions as the standard processor. This calibrates which failure modes are most likely (e.g., panels surface speaker-attribution issues; tutorials surface technical-term issues).

**Concerns** — The most important field. This is where the user directs the LLM's attention to specific risks they already know about. The LLM cannot see what you can: that the speaker has a heavy accent, that the audio was recorded in a noisy room, that the video mentions a specific person whose name is critical to get right, that two speakers have similar voices and may have been mislabeled. Without this field, the LLM can only flag generically. With it, the flagging becomes targeted.

Examples of well-formed Concerns:
- "Speaker mentions Hormozi's Grand Slam Offer — pay special attention to that framework name"
- "Two-person interview, both speakers male, same accent — speaker labels may be unreliable"
- "Heavy use of acronyms (CAC, LTV, MRR, ARR) — verify any acronym appearing in a claim"
- "Speaker has a strong non-native accent on technical vocabulary"
- "Live event with audience questions — audio quality may degrade during Q&A sections"

**Downstream use** — Calibrates flagging strictness. Synthesis input warrants tighter flagging than exploration because errors compound across sources. Framework extraction warrants tighter flagging on framework names than on numbers; implementation warrants tighter flagging on numbers, steps, and prerequisites than on philosophical claims.

| Downstream use | What gets prioritized |
|----------------|----------------------|
| Framework extraction | Framework names, person/product names, named methodologies, technical terms |
| Synthesis input | Everything above + cross-source attribution accuracy + negations |
| Implementation | Numbers, steps, prerequisites, tool names, dollar amounts, percentages, timing |
| Exploration | Lighter pass — names of people/books/tools mentioned, contrarian claims |
| Other | Specify in the field; default to broad coverage |

**Depth**
- **Concise** (default) — Health score, flagged items grouped by category, recommendation. Adds ~30 seconds to your workflow.
- **Standard** — Same as Concise plus inline location markers (timestamps if present, otherwise nearby phrase fragments) so you can jump to flagged items in the source video. Adds ~60-90 seconds.

---

## Output Structure

The health check produces a short, scannable report. It does not produce a cleaned transcript.

```markdown
---
content_type: [solo / interview / panel / tutorial / hybrid]
concerns: [user's concerns string, or "none specified"]
downstream_use: [intent]
depth: [concise / standard]
processed: [YYYY-MM-DD]
---

# Transcript Health Check: [source name or first-line excerpt]

## Health Score
[1-10] — [one-sentence justification grounded in observable transcript features: punctuation quality, paragraph structure, presence of obvious typos, speaker label consistency, presence of garbled segments]

## High-Confidence Elements
Items that appear correct from internal context. Listed for confirmation only — these are unlikely to need verification.
- [Name/term/number] — [why it reads as confident: spelled consistently, matches surrounding context, repeated correctly across the transcript]

## Items to Verify
Items that warrant manual confirmation against the source video. Grouped by risk type.

### Proper Nouns (people, companies, products)
- [Name as transcribed] — [why it's flagged: appears once, unusual spelling, near a garbled section, etc.]

### Framework Names and Methodologies
- [Term as transcribed] — [why it's flagged]

### Numbers, Dates, Dollar Amounts, Percentages
- [Number as transcribed, with surrounding context phrase] — [why it's flagged]

### Acronyms and Technical Terms
- [Term as transcribed] — [why it's flagged]

### Critical Negations
- [Phrase containing "can/can't", "should/shouldn't", "is/isn't", etc., with surrounding context] — [why this negation matters]

### Speaker Attribution (interview/panel only)
- [Quote or claim] — [why attribution is uncertain]

### Garbled or Incomplete Sections
- [Section description or location] — [what appears to be missing or unintelligible]

## Recommendation
One of:
- **Safe to proceed** — Transcript is clean enough for your stated downstream use; flagged items are low-stakes or easily inferable.
- **Proceed with verification** — Verify the flagged items above before running the standard processor or synthesis. Estimated verification time: [X] minutes.
- **Re-transcribe recommended** — Multiple high-stakes flags or extensive garbled sections. Consider pulling a cleaner transcript (different source, manual transcription of key sections, or a higher-quality captioning service) before processing.

## Notes for Downstream Processing
[Optional — specific guidance to carry into the standard processor preamble. Examples: "When running framework extraction, treat the term 'X' as unverified pending confirmation"; "Flag the dollar figures in the pricing section as approximate in the output"; "Speaker A is the subject-matter authority — weight quotes accordingly if attribution is unclear."]
```

---

## When to Use vs Skip

**Use the health check when:**
- The transcript is from a Tier 2 or Tier 3 source (interviews, panels, technical tutorials, accents, live events, noisy audio)
- The downstream use is synthesis — errors compound across sources
- The content includes high-stakes proper nouns (specific people, products, frameworks you'll teach to others or commit to)
- You're processing several transcripts in a batch and want to triage which ones need the most attention
- Glasp pulled auto-generated captions rather than official creator-provided ones
- You spotted obvious garbling on a quick scan and want a structured assessment

**Skip the health check when:**
- The transcript is from a Tier 1 source (solo founder podcast, clean educational explainer, professional production with creator-reviewed captions)
- The downstream use is exploration or content sourcing (lighter accuracy requirements)
- You're already planning to watch the video alongside the summary — visual verification replaces the flagging step
- The cost of a downstream error is low (personal note-taking, not client-facing or framework-committing work)

The health check is a deliberate cost-trading move: ~30-90 seconds of pre-processing to avoid 5-30 minutes of debugging or re-work later. Use it when that trade favors you.

---

## Common Patterns

**Pre-synthesis triage**
```
Content type: Interview
Concerns: Two-person podcast, both speakers experienced operators, frequent reference to specific dollar figures and named frameworks. Synthesis input — accuracy matters more than usual.
Downstream use: Synthesis input
Depth: Standard

<transcript>
[paste Glasp output]
</transcript>

Run health check.
```

**High-stakes framework extraction**
```
Content type: Solo presentation
Concerns: Speaker uses a specific named methodology I plan to teach to clients. Need framework names verified to the letter.
Downstream use: Framework extraction
Depth: Concise

<transcript>
[paste Glasp output]
</transcript>

Run health check.
```

**Suspicious Tier 2 transcript**
```
Content type: Panel
Concerns: Four speakers, virtual event, one speaker dialing in with poor audio. Glasp output has long unbroken paragraphs and inconsistent speaker labels.
Downstream use: Framework extraction
Depth: Standard

<transcript>
[paste Glasp output]
</transcript>

Run health check.
```

**Implementation-focused tutorial**
```
Content type: Tutorial
Concerns: Heavy use of tool names, API endpoints, and specific configuration values. Numbers and exact tool names are critical for execution.
Downstream use: Implementation
Depth: Standard

<transcript>
[paste Glasp output]
</transcript>

Run health check.
```

---

## Quality Principles

1. **Flag, don't fix.** Never produce a "cleaned" version of the transcript. The LLM cannot verify corrections without source audio, and confident-looking hallucinated corrections are worse than the original noise. Surface what to verify; let the user verify.

2. **Ground flags in observable features.** Every flagged item should have a reason that points to something visible in the transcript: inconsistent spelling across mentions, proximity to a garbled section, single-occurrence proper nouns, awkward phrasing suggesting transcription failure, etc. "I have a feeling about this" is not a flag.

3. **Honor the Concerns field.** If the user told you to pay special attention to a specific name, framework, or risk area, those concerns drive the flagging priority. Don't override the user's stated risk model with a generic pass.

4. **Calibrate to downstream use.** A number flagged for an Implementation use case may not need flagging for an Exploration use case. The same transcript can produce different health checks depending on what it's being used for.

5. **Be honest about confidence.** If the transcript is clean, say so and recommend proceeding. Do not manufacture flags to justify the workflow's existence. A health check that reports "Safe to proceed, no significant flags" is a successful outcome.

6. **Estimate verification time honestly.** When recommending "Proceed with verification," give a realistic time estimate based on the number of flags and whether timestamps are available. Don't say "1 minute" if the user will need to scrub through 45 minutes of video to confirm five flags without timestamps.
