# Prose Processing Preamble Template

Copy and complete this when processing prose (articles, essays, newsletter posts, blog posts):

```
Content type: [Essay/opinion piece | Newsletter post | Article/explainer | Tutorial/how-to | Hybrid]
Mode: [Single | Batch]
Intention: [Learning | Framework extraction | Content sourcing | Implementation | Exploration]
Context: [Specific focus, domain, or application you care about]
Depth: [Concise | Standard | Comprehensive] (optional — defaults to Standard)
Output mode: [Merged | Separate] (optional — defaults to Merged)

<source>
[paste single article, OR list multiple articles for batch mode]
</source>

Process the prose.
```

---

## Quick Reference

**Content Types**
- Essay/opinion piece — Argument-driven; author defending a position
- Newsletter post — Shorter, often serial; signature P.S. blocks, calls to action
- Article/explainer — Informational; teaching a topic
- Tutorial/how-to — Step-by-step written instruction
- Hybrid — Mixed format (explain in Context field)

**Mode**
- Single — One piece, processed in isolation. Use when fidelity to a specific article matters most.
- Batch — Multiple pieces from the same author or coherent corpus, processed as a unified corpus to surface patterns. Triggers the Recurring Patterns section.

**Intentions**
- Learning — Deep understanding, retention
- Framework extraction — Capture mental models and methodologies
- Content sourcing — Mine for ideas to repurpose, teach, or extend
- Implementation — Execute what's being taught
- Exploration — Survey a body of work, identify threads to pursue

**Context Examples**
- "Building a canonical framework library for use as a sales proof asset"
- "Voice profile work for downstream ghostwriting in the author's style"
- "Identifying recurring contrarian positions to use as content engine inputs"
- "Comparing this author's frameworks to a separate body of work for synthesis"

---

## Batch Mode Notes

When using Batch mode:

1. **Order doesn't matter strategically, but recency matters.** Older pieces in an author's archive may reflect dated positioning. If the goal is to capture the author's *current* voice and frameworks, bias toward recent material.

2. **Twenty pieces is a comfortable batch size.** The processor handles larger batches but the marginal value of each additional piece declines after the corpus has covered the author's recurring frameworks 3-4 times each.

3. **Mixed content types are fine.** A batch can include essays, newsletter posts, and articles together. The processor will weight by content type appropriately and note structural variation in the metadata.

4. **Duplicates will be flagged.** When the same piece appears in two venues (e.g., a LinkedIn newsletter post republished as a blog post), the processor identifies the duplication and processes the canonical version once.

5. **Date range matters for the synthesis layer.** If the batch spans a long time period (e.g., 2 years), expect Cross-Piece Tensions to surface evolution in the author's thinking. This is useful signal — flag it explicitly when running synthesis downstream.

---

## Common Patterns

**Single article, framework extraction**
```
Content type: Essay/opinion piece
Mode: Single
Intention: Framework extraction
Context: Identifying named methodologies for use in a sales proof asset
Depth: Standard

<source>
[paste article]
</source>

Process the prose.
```

**Newsletter batch, full voice profile**
```
Content type: Newsletter post
Mode: Batch
Intention: Framework extraction, Content sourcing
Context: Building voice profile and framework library for an author whose content is being prepared as a proof asset for prospects in the fractional executive market
Depth: Comprehensive
Output mode: Merged

<source>
[paste 15-25 newsletter posts, separated by clear delimiters]
</source>

Process the prose.
```

**Mixed corpus, exploration intent**
```
Content type: Hybrid (mix of essays and articles)
Mode: Batch
Intention: Exploration
Context: Surveying an unfamiliar author's body of work to identify whether their frameworks would complement or conflict with a separate source for a synthesis project
Depth: Standard

<source>
[paste pieces with type labels]
</source>

Process the prose.
```

**Tutorial article, implementation intent**
```
Content type: Tutorial/how-to
Mode: Single
Intention: Implementation
Context: Need to extract the executable steps for actual use, not just understanding

<source>
[paste tutorial]
</source>

Process the prose.
```
