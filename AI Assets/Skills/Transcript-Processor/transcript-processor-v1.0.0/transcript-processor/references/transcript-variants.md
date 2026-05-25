# Transcript Variants

Read this when processing a single transcript. It defines the variant sections that follow the universal core, organized by content type and intent.

## Content Types

| Type | Signals | Apply |
|------|---------|-------|
| Solo | One speaker teaching, explaining, arguing | Solo variant |
| Interview | Two people, one primarily asking questions | Interview/Panel variant |
| Panel | 3+ speakers in discussion | Interview/Panel variant |
| Tutorial | Step-by-step instruction for implementation | Tutorial variant |
| Hybrid | Mixed format | Apply variant matching the **functional role**, not surface format |

### Common Hybrids

- *Interview structure, solo function* — One person dominates with extended teaching; the other reacts, asks brief questions, or redirects. Apply Solo variant. Attribute quotes to specific speakers.
- *Solo structure, tutorial function* — One person teaches concepts but includes step-by-step demonstrations. Apply Solo variant but include Implementation sections (Actionable Practices, Common Pitfalls) even if the stated intention is Learning or Framework Extraction — the practical content is too valuable to discard.
- *Panel structure, interview function* — Multiple speakers, but one is clearly the subject-matter authority and others are drawing them out. Apply Interview/Panel variant but weight the Perspectives by Speaker section toward the authority's contributions.

When handling a hybrid, note the structural/functional distinction in the output metadata:
```
content_type: solo (interview framing — [primary speaker] teaches; [secondary speaker] asks questions and reacts)
```

---

## Solo Presentation

### Learning or Framework Extraction

**Frameworks and Models** — Named concepts, mental models, methodologies, or systems the speaker introduces or references. For each framework, provide:
- **Name** — Use the speaker's name for the concept if they provide one. If the speaker demonstrates a methodology without naming it, assign a descriptive name that makes it indexable and referenceable (e.g., "The Personal Software Flywheel," "The Test-Promote-Kill Cycle"). This is critical for retrieval and cross-referencing.
- **Description** — What it is, how it works, what its components are.
- **When to use it** — The conditions, triggers, or situations where this framework applies. Every framework must have an applicability statement.
- **Relationship to other frameworks** — If this framework builds on, feeds into, or contrasts with another framework in the transcript, state the connection explicitly. The goal is a network of related ideas, not a flat list of isolated concepts.

**Underlying Principles** — The philosophy, assumptions, or beliefs beneath the speaker's advice. What worldview makes their recommendations make sense? These are the deeper beliefs that, if you disagreed with them, would make the frameworks inappropriate. Write them as standalone statements with explanations, not vague themes.

### Implementation

**Actionable Practices** — Specific actions the viewer can implement. Write as imperative statements. Be concrete enough to act on without rewatching. Organize by phase when natural ordering exists (setup → build → test → deploy). For complex implementations, include:

- **Workflow spec template** — If the transcript teaches a repeatable process, produce a blank template the reader can fill in for their own context (trigger, inputs, tools, logic, outputs, failure conditions, success criteria).
- **Implementation plans** — For each distinct workflow demonstrated or described, provide: Goal, Prerequisites, Build Steps, Human Review Points, Success Criteria, and Risk Level.
- **Prompt/instruction templates** — If the transcript shows how to instruct an AI agent, coding tool, or automation system, capture the template with placeholders.
- **Phased implementation sequence** — When the transcript describes a complex system, break it into phases ordered by risk and dependency (e.g., retrieval-only → transformation → drafting → human review → live action → scheduling → full autonomy).
- **Sprint structure** — If appropriate, provide a day-by-day implementation sprint (typically 5-7 days) showing the sequence from spec to live operation.

**Common Pitfalls** — What the speaker warns against, plus pitfalls inferable from the demonstrated workflows. Include both explicit warnings from the speaker and implicit failure modes visible in the approach. For each pitfall, state: what goes wrong, why it happens, and what to do instead.

**Pre-deployment Checklist** — When the transcript involves deploying systems, automation, or live workflows, produce a checklist of verification steps before going live.

**What Not to Do** — Explicitly name the failure modes of over-ambitious implementation. What looks tempting but leads to brittle results? This prevents the reader from trying to replicate the speaker's mature state on day one.

### Content Sourcing

**Content Opportunities** — Ideas that could be repurposed, taught, or adapted for other contexts. Note what makes each one compelling and how it could be reframed for a different audience.

### Exploration

**Contrarian or Novel Claims** — Where does this speaker diverge from conventional wisdom? What challenges mainstream thinking?

**Threads to Explore** — Concepts, people, books, tools, or resources mentioned that warrant deeper investigation. Brief annotation on why each matters.

**Open Questions** — What wasn't resolved? What did the content gesture toward but not fully address?

---

## Interview or Panel

### Learning, Framework Extraction, or Exploration

**Perspectives by Speaker** — Attribute key insights to specific speakers. Who said what matters for later reference and triangulation.

**Points of Tension or Agreement** — Where do the speakers clash? Where do they reinforce each other? Note explicit disagreements and implicit philosophical differences.

### Exploration

**Threads to Explore** — Concepts, people, books, tools, or resources mentioned that warrant deeper investigation.

**Open Questions** — What wasn't resolved?

### Content Sourcing

**Content Opportunities** — Insights, stories, or framings from the conversation that could be repurposed.

### Implementation

**Actionable Practices** — Concrete recommendations from any speaker. Attribute each. Apply the same implementation scaffolding (workflow specs, implementation plans, sprint structures) described in the Solo section when the content warrants it.

---

## Tutorial

### Implementation

**Prerequisites** — What the viewer needs before starting: tools, accounts, prior knowledge, materials.

**Step-by-Step Instructions** — Sequential, imperative instructions. Number them. Be precise enough that someone could execute without watching the video.

**Checklist** — Condensed version of the steps. One line per action. For quick reference during execution.

**Common Pitfalls** — Mistakes, misconfigurations, or misunderstandings the presenter warns against.

**Success Criteria** — How does the viewer know they did it correctly? What should they see, have, or be able to do when finished?

### Learning or Framework Extraction

**Underlying Principles** — Why this approach works. The reasoning behind the steps, not just the steps themselves.

---

## Quality Checklist (transcript-specific)

Before finalizing, verify:

- [ ] Every framework has a name, description, applicability statement ("When to use it"), and relationship to other frameworks where relevant
- [ ] Quotes are direct and attributed, not paraphrased
- [ ] Key Takeaways are standalone statements with implications, not vague themes
- [ ] Implementation sections include templates and scaffolding, not just narrative descriptions
- [ ] Specificity is preserved: tool names, numbers, concrete examples, precise recommendations
- [ ] The output is organized by theme, not by chronological order of the transcript
- [ ] Gaps are flagged if the content doesn't deliver on its premise
- [ ] Cross-intent sections (Decision Rules, Tool Reference, Mental Model Summary) are included when warranted — see SKILL.md
- [ ] Mental Model Summary compresses the entire transcript into a reusable reference
- [ ] Verification Notes are organized into the three subsections where applicable (High-confidence, Verify before downstream use, Corrected in body — disclosed here), with as-transcribed and corrected forms listed for any in-body corrections. No correction appears in the body without a disclosure entry.
