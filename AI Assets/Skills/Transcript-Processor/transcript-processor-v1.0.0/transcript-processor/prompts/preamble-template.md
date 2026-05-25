# Transcript Processor — Preamble Template

Copy this template, fill in the bracketed fields, paste your transcript, and submit.

```
Content type: [Solo presentation | Interview | Panel | Tutorial | Hybrid]
Intention: [Learning | Framework extraction | Content sourcing | Implementation | Exploration]
Context: [Specific focus, domain, or application]
Depth: [Concise | Standard | Comprehensive]
Output mode: [Merged | Separate]

<transcript>
[paste transcript here]
</transcript>

Process the transcript.
```

---

## Minimum required fields

- **Content type** — Required.
- **Intention** — Required. Can be a single intent or a comma-separated list.
- **Transcript content** — Required inside the `<transcript>` tags.

Defaults apply if omitted:

- **Context** — If blank, the summary will be generic. Always provide context if you have a specific application in mind.
- **Depth** — Defaults to Standard.
- **Output mode** — Defaults to Merged. Only matters when multiple intents are specified.

For the definitive reference on every field and every valid value, see `field-reference.md`. For worked examples, see `preamble-examples.md`. For pre-built configurations for common workflows, see `common-patterns.md`.
