# Synthesis Request Template

Use this template when combining two or more sources into a unified framework. This is a distinct workflow from the transcript processor — use it when you want a framework that emerges from combining sources, not separate summaries of each.

Copy and complete this when running a synthesis:

```
Synthesis goal: [Complementary | Integrative | Evaluative]
Application context: [What this combined framework will be used for — be specific]
Depth: [Concise | Standard | Comprehensive] (optional — defaults to Standard)
Output format: [Named framework with components | Decision model | Step-by-step methodology | All three] (optional — defaults to Named framework with components)

Sources:

Source A: [filename of processed summary, OR label + raw transcript below]
<source id="A">
[paste processed summary text, OR raw transcript]
</source>

Source B: [filename of processed summary, OR label + raw transcript below]
<source id="B">
[paste processed summary text, OR raw transcript]
</source>

Process the synthesis.
```

---

## Field Reference

**Synthesis goal**

| Goal              | What it produces                                             | When to use it                                               |
| ----------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| **Complementary** | A unified framework where each source contributes distinct, compatible components | Sources cover different layers of the same problem without conflicting |
| **Integrative**   | A combined methodology where the stronger elements of each source survive | One source is stronger on strategy, the other on execution — or one fills gaps the other leaves |
| **Evaluative**    | A tension map with decision rules for when to apply each source's approach | You want to stress-test frameworks against each other before committing, or sources give conflicting advice |

**Input types**

The synthesis workflow accepts three input configurations:

- **Processed summaries** — Paste the full summary text from a previous transcript processing run. Fastest path; frameworks are already named and structured.
- **Raw transcripts** — Paste the transcript directly. The processor runs a lightweight extraction pass before synthesizing. Adds processing time; Standard depth recommended unless the content is high-priority.
- **Mixed** — One source as a processed summary, another as a raw transcript. The processor handles each appropriately.

Label each source clearly so the processor can track attribution through the synthesis.

**Application context**

The most important field in a synthesis request. The unified framework is built toward this context — it determines which elements of each source are retained, how tensions are resolved, and what the Application section addresses. Be specific about your situation, your audience, and what you intend to do with the output.

**Output format**

| Format                              | Best for                                                     |
| ----------------------------------- | ------------------------------------------------------------ |
| **Named framework with components** | Reference document, knowledge system filing, teaching to clients |
| **Decision model**                  | Situations with multiple conditions or branching logic       |
| **Step-by-step methodology**        | When the synthesis goal is primarily implementation          |
| **All three**                       | High-priority syntheses you'll use in multiple ways          |

---

## Common Patterns

**Complementary — capture mechanism + messaging logic**
```
Synthesis goal: Complementary
Application context: Building high-converting landing pages for personal brand operators — combining ScoreApp's asset structure with StoryBrand's positioning logic to produce a unified page framework for my niche
Depth: Comprehensive
Output format: Named framework with components

Source A: priestley-scoreapp-landing-pages_framework-extraction.md
<source id="A">
[paste processed summary]
</source>

Source B: miller-storybrand-seven-elements_framework-extraction.md
<source id="B">
[paste processed summary]
</source>

Process the synthesis.
```

**Integrative — strategy layer + execution layer**
```
Synthesis goal: Integrative
Application context: Creating a complete client onboarding methodology — one source covers the strategic framework, the other covers the operational steps
Depth: Standard
Output format: Step-by-step methodology

Source A: [strategy source]
<source id="A">
[paste content]
</source>

Source B: [execution source]
<source id="B">
[paste content]
</source>

Process the synthesis.
```

**Evaluative — stress-testing before committing**
```
Synthesis goal: Evaluative
Application context: Deciding whether Hormozi's Grand Slam Offer structure conflicts with or complements Priestley's 5 Ps before building my client offer architecture
Depth: Standard
Output format: Decision model

Source A: hormozi-grand-slam-offer_framework-extraction.md
<source id="A">
[paste processed summary]
</source>

Source B: priestley-five-ps_framework-extraction.md
<source id="B">
[paste processed summary]
</source>

Process the synthesis.
```