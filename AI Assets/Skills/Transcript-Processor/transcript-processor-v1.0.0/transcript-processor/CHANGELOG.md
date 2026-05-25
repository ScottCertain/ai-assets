# Changelog

All notable changes to the Transcript Processor will be documented here.

This project follows [Semantic Versioning](https://semver.org/). The format is based on [Keep a Changelog](https://keepachangelog.com/).

---

## [1.0.1] — 2026-05-14

### Changed

- **Verification Notes structure now permits a third subsection: "Corrected in body, disclosed here."** Refines the prior "never silently correct" rule, which conflated two cases: (a) transcription artifacts whose correct version is unambiguous from context (e.g., "Claude" rendered as "Claw" throughout a Claude tutorial; "Blotato" rendered as "potato" in a transcript that elsewhere shows the product's MCP URL), and (b) items where the correct version is genuinely uncertain. The rule now is: correct in the body when context makes the right version unambiguous, and always disclose the correction in Verification Notes; preserve and flag when the right version is genuinely uncertain. Every correction must be auditable. Updated SKILL.md (Universal Core → Verification Notes; Processing Guideline #11) and `references/transcript-variants.md` (Quality Checklist).
- **Test 7 expected behavior updated** in the v1.0.0 test plan to reflect the new three-subsection structure.

### Why

Test 6 of the v1.0.0 test plan surfaced an output where the source transcript had unusually heavy transcription noise — "Claude" rendered as "Claw" hundreds of times in a Claude tutorial; "Blotato" rendered as "Blot," "potato," and other variants. Strict application of the prior rule would have produced a body unreadable for buyers ("Claw," "potato," etc.) — materially worse than the model's natural behavior of correcting from context and disclosing. The rule has been refined to formalize the correct distinction rather than bend it.

---

## [1.0.0] — 2026-05-13

### Initial release

The first stable version of the Transcript Processor, a Claude Skill for processing single transcripts into structured executive summaries.

**Added**

- Intent-led design — the Skill declares its primary purpose (helping the user extract maximum value from their transcript by ensuring intention is understood before processing) as a north star. The preamble fields, walkthrough behavior, processing guidelines, and operating conventions all derive from this intent rather than being free-floating rules. When a case is ambiguous or conventions conflict, the Skill falls back to the declared intent and applies judgment in service of it.
- Conversational preamble walkthrough — when a transcript is submitted without a preamble (or with an incomplete preamble), the Skill walks the user through the required fields conversationally, presenting valid values as easy-to-pick options. Removes the need to read documentation before first use.
- Five content types: Solo presentation, Interview, Panel, Tutorial, Hybrid
- Five intents: Learning, Framework extraction, Content sourcing, Implementation, Exploration
- Three depth settings: Concise, Standard, Comprehensive
- Two output modes: Merged (single combined document) and Separate (one document per intent)
- Multi-intent processing with section deduplication when intents overlap
- Universal core sections: Thesis, Key Takeaways, Notable Quotes, Verification Notes
- Variant sections per content type covering Frameworks and Models, Underlying Principles, Actionable Practices, Common Pitfalls, Implementation Plans, Sprint Structures, Content Opportunities, Contrarian or Novel Claims, Threads to Explore, Open Questions, Perspectives by Speaker, and Points of Tension or Agreement
- Cross-intent sections: Decision Rules, Tool/Resource Reference Table, Mental Model Summary
- Hybrid content type handling with surface/function notation in metadata
- Verification Notes that flag proper nouns, framework names, numbers, and critical negations without silently "correcting" the transcript
- Web enrichment for the most significant references (books, tools, people, frameworks) named in the transcript
- Power-user fast path — users who paste a complete preamble bypass the walkthrough entirely
- Comprehensive prompts library: preamble template, worked examples, field reference, common patterns
- Operating conventions for typo-tolerant trigger phrases, missing-content stops, field mismatch handling, and divergent-intent defaults

**Known limitations**

- One transcript per run. To combine multiple transcripts into a unified framework, use the Synthesis Engine (sold separately).
- Cannot triage transcript quality before processing. For pre-processing health checks on noisy or high-stakes transcripts, use the Transcript Quality Check (sold separately).
- Processes spoken content only. For written prose (essays, articles, newsletter posts), use the Prose Processor (sold separately).
- Package modification is not supported. Custom versions tailored to specific domains are available as a separate custom-work engagement.
