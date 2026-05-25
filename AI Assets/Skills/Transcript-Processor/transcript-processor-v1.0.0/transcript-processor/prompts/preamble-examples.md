# Transcript Processor — Worked Examples

Three filled-in preambles from real processing sessions. Use these as patterns for your own work.

---

## Example 1: Kitchen-sink Comprehensive run on a long-form solo presentation

**Source:** A 47-minute YouTube interview where one expert teaches at length and the host mostly reacts. Functionally solo even though structurally an interview.

**Use case:** You want every lens applied to a high-priority source — frameworks, principles, actionable steps, and unanswered threads — all in one document.

```
Content type: Hybrid (interview structure, solo function — Caleb Ralston teaches at length while the host asks short questions and reacts)
Intention: Learning, Framework extraction, Implementation, Exploration
Context: Studying the world's best minds in personal branding to build my own brand
Depth: Comprehensive
Output mode: Merged

<transcript>
[paste transcript here]
</transcript>

Process the transcript.
```

**Why this configuration:** Four intents in Merged mode produces one rich reference document with every angle covered. Comprehensive depth surfaces full implementation plans, tool references, and decision rules. The Hybrid notation in the Content type field tells the processor to apply the Solo variant while still attributing quotes to the right speaker.

---

## Example 2: Deep dive on a single intent

**Source:** A long-form interview where one guest dominates the conversation with extended teaching while the host redirects.

**Use case:** You want maximum depth on one specific lens — in this case, retention-focused understanding of the speaker's thinking — without the noise of unrelated intent sections.

```
Content type: Interview (hybrid framing — Grace Andrews dominates with extended teaching; Matt Hall asks brief questions and redirects)
Intention: Learning
Context: Understanding the thoughts, philosophies, and strategies of the world's best brand-building professionals
Depth: Comprehensive
Output mode: Merged

<transcript>
[paste transcript here]
</transcript>

Process the transcript.
```

**Why this configuration:** Single-intent Comprehensive runs produce the deepest possible treatment of one lens. When you only care about one angle on a source (here, deep understanding), this is the cleanest output. Run the same transcript again with a different intent if you want a separate document on, say, framework extraction.

---

## Example 3: Multi-intent Separate mode for divergent intents

**Source:** A long interview with one expert covering a complex topic. You want each lens treated as its own complete reference document.

**Use case:** You want four independently-complete documents — one for understanding, one for the framework library, one for execution, one for follow-up research — that can be filed and used independently.

```
Content type: Interview (hybrid — interview structure with one expert dominating; the host asks, the guest teaches)
Intention: Learning, Framework extraction, Implementation, Exploration
Context: Operationalizing learnable traits from exceptional people; building an indexable framework library
Depth: Comprehensive
Output mode: Separate

<transcript>
[paste transcript here]
</transcript>

Process the transcript.
```

**Why this configuration:** Separate mode produces four files (one per intent) instead of one combined document. Each file has its own universal core (Thesis, Key Takeaways, Notable Quotes, Verification Notes) tailored to that intent, plus the variant sections that intent triggers. Use this when intents are divergent (Learning and Implementation, for instance, want very different kinds of detail) or when outputs will be filed in different knowledge systems.

---

## Choosing between Merged and Separate

| Use Merged when... | Use Separate when... |
|--------------------|----------------------|
| Intents are complementary (Learning + Framework Extraction) | Intents are divergent (Learning + Implementation) |
| You want one canonical reference document | You want maximum depth per intent |
| You'll read the output in one sitting | Different intents go to different downstream uses |
| The source is short or focused | The source is long-form and rich |

When in doubt for multi-intent runs at Comprehensive depth, Separate mode usually produces more usable outputs.
