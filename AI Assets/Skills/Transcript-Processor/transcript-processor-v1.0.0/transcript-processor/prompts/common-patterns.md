# Transcript Processor — Common Patterns

Pre-built preambles for the most common processing configurations. Pick the pattern that matches your situation, fill in the bracketed fields, paste your transcript, and submit.

---

## Pattern 1: Comprehensive Multi-Intent Merged (the kitchen-sink)

**Use when:** You want every lens applied to a high-priority source in one rich reference document.

```
Content type: [Solo presentation | Interview | Panel | Tutorial | Hybrid (explain)]
Intention: Learning, Framework extraction, Implementation, Exploration
Context: [Your specific application or focus]
Depth: Comprehensive
Output mode: Merged

<transcript>
[paste transcript here]
</transcript>

Process the transcript.
```

**Produces:** A single long document with thesis, takeaways, quotes, verification notes, then nested intent blocks covering frameworks, principles, actionable practices, pitfalls, contrarian claims, threads, and open questions. Plus cross-intent sections (Decision Rules, Tool Reference, Mental Model Summary) when warranted.

**Best for:** Long-form expert interviews, keynotes, or talks where the content is rich enough to justify deep multi-lens treatment.

---

## Pattern 2: Comprehensive Multi-Intent Separate (independent files per lens)

**Use when:** You want maximum depth per intent, with each lens treated as its own complete reference document filed in your knowledge system.

```
Content type: [Solo presentation | Interview | Panel | Tutorial | Hybrid (explain)]
Intention: Learning, Framework extraction, Implementation, Exploration
Context: [Your specific application or focus]
Depth: Comprehensive
Output mode: Separate

<transcript>
[paste transcript here]
</transcript>

Process the transcript.
```

**Produces:** Four standalone files (one per intent), each with its own universal core and full intent-specific treatment. Cross-intent sections are placed in whichever file they're most relevant to.

**Best for:** Operationalizing a high-value source where each lens (learning, framework, implementation, exploration) will be used independently by different downstream workflows.

---

## Pattern 3: Single-Intent Deep Dive

**Use when:** You only care about one lens on a source — most often Framework Extraction for building a framework library.

```
Content type: [Solo presentation | Interview | Panel | Tutorial | Hybrid (explain)]
Intention: [Framework extraction | Learning | Implementation | Content sourcing | Exploration]
Context: [Your specific application or focus]
Depth: Comprehensive
Output mode: Merged

<transcript>
[paste transcript here]
</transcript>

Process the transcript.
```

**Produces:** A single focused document covering only the requested intent, at maximum depth.

**Best for:** Building a framework library from a series of sources (run each source with Framework Extraction); preparing implementation references from tutorial content; collecting research threads from exploratory talks.

---

## Pattern 4: Quick Pass

**Use when:** You're triaging a transcript to decide whether it deserves deeper processing — or you just want the top-line takeaways without the full treatment.

```
Content type: [Solo presentation | Interview | Panel | Tutorial | Hybrid (explain)]
Intention: Learning
Context: [Your specific application or focus]
Depth: Concise
Output mode: Merged

<transcript>
[paste transcript here]
</transcript>

Process the transcript.
```

**Produces:** Thesis + 3-5 Key Takeaways + Notable Quotes + Verification Notes + brief framework/principle mentions. No implementation scaffolding, no exhaustive cross-intent sections.

**Best for:** Decision points on whether a source is worth the full Comprehensive treatment; quick reference notes for content you've already absorbed once.

---

## When none of the patterns fit

Build a custom preamble using `preamble-template.md` and `field-reference.md`. The patterns above cover the most common configurations, but the field combinations are open-ended. You can mix any content type with any intent set, any depth, and either output mode.

If you find yourself building the same custom configuration repeatedly and think it deserves to be a named pattern in a future version of this Skill, reach out via the Encoded contact form. Patterns that prove genuinely useful across multiple users get added to subsequent releases.
