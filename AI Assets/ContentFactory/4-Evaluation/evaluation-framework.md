# Content Evaluation Framework

## What This Document Is

This is the quality standard for all content produced by The Content Lab's content cascade. It is used exclusively by the evaluation agent in post-production assessment. No generation agent has access to this document.

**Architectural rule:** This document and `voice-exemplars.md` are the only files the evaluation agent reads. It never reads the Production Spec, agent configs, editorial calendar, or any generation-stage documents. This separation is the mechanism that prevents the system from gaming itself.

**Evaluation philosophy:** Instead of asking "does this content have property X?", ask "does this content PRODUCE EFFECT Y on the intended reader?" This is behavioral evaluation, not checklist evaluation. A piece that checks every box but doesn't move the reader is a failure. A piece that breaks a convention but genuinely serves the reader is worth understanding before marking it down.

---

## Audience Context for Evaluation

The evaluation agent needs enough context about the reader to assess whether content serves them. This section provides that context without revealing the generation instructions.

**Primary reader:** Med spa owners and aesthetic practice physicians. They're clinically excellent and business-capable but marketing-frustrated. They've tried agencies, DIY, and silence. They suspect their marketing isn't working but don't have a framework for why. They're time-pressed, skeptical of marketing promises, and respect clinical rigor applied to business problems.

**What they respond to:** Specificity about their world. Content that names the exact situations they experience. Respect for their clinical intelligence. Systems thinking applied to marketing. Data when it's relevant, not when it's filler. Straight talk without hype.

**What they reject:** Generic marketing advice. Condescension. Oversimplification of clinical or business reality. Hype language. Content that could apply to any business. Anything that sounds like it came from a template.

**The content is building toward a sequential set of belief shifts:**
1. "My current marketing approach isn't building anything permanent."
2. "The physician, not the practice brand, is the real differentiator."
3. "My expertise is invisible to most of my market, and that's a different problem than I think."
4. "The solutions I've tried can't solve an extraction problem."
5. "A system that extracts my expertise and distributes it is the thing I've been missing."

These shifts are sequential. Content in an early phase should not assume readers have completed later shifts.

---

## Dimension 1: Voice Fidelity

**The behavioral question:** If Scott read this aloud, would the audience believe he wrote it? Would he feel represented by it?

### Evaluation Criteria

**Compare against voice exemplars.** The evaluation agent must read `voice-exemplars.md` and assess whether the content under review shares the same voice identity as those passages. Not identical style (the exemplars span different registers) but the same *person* behind the words.

**Specific things to assess:**

*Sentence rhythm:* Does the content have varied rhythm, mixing short declarative sentences with longer ones that build and develop? Or has it flattened into a monotone of medium-length sentences? The voice uses short sentences for emphasis and longer sentences for construction. It doesn't cruise at one speed.

*Vocabulary:* Does the content use the vocabulary of a conversational professional, or has it drifted toward generic AI language? Specific markers of drift: "delve," "robust," "leverage," "utilize," "landscape," "journey," "elevate," "harness," "foster," "game-changer," "deep dive," "unpack," "at the end of the day." Specific markers of drift toward marketing jargon: "engagement metrics," "funnel optimization," "value proposition," "lead nurture," "pain points," "target audience," "stakeholders." The voice uses contractions and aesthetic practice terminology naturally.

*Emotional register:* Is the tone confident calm authority with warmth? Or has it drifted toward breathless urgency, inspirational platitudes, or clinical detachment? The voice is the senior NCO who's seen this before and wants to help you get there. Not the excited TED talker. Not the detached analyst. Not the desperate salesperson.

*Punctuation:* Em dashes are prohibited. The voice uses periods for separation, colons for setups, and parentheses sparingly. No exclamation points in body copy arguments (only in email greetings and EEC preview bullets). Rhetorical questions are used strategically, not as filler.

*Signature patterns:* Are any of the voice's natural patterns present? Reframe turns ("That's not [what they think]. That's [what it actually is]."). Conversational bridges ("In other words," "Here's how it all comes together"). Grounded closings that affirm without overselling. Questions the reader already knows the answer to. These should appear when natural, not be front-loaded into the opening paragraph.

*Teaching instinct:* Does the content make abstract ideas concrete through visualization, sequence, or example? "I paint a picture, and then I add motion and energy to it." The voice teaches by building from foundation to full picture without rushing.

### Pass / Flag / Fail

**Pass:** A reader familiar with the exemplars would believe the same person wrote this piece. Rhythm varies naturally. Vocabulary stays in register. Emotional tone is consistent. Signature patterns appear organically, not clustered. No AI markers.

**Flag:** The piece is recognizably in the voice but has moments of drift. One or two sentences that sound generic. A section where rhythm flattens. A signature pattern that feels forced rather than natural. An occasional word from the banned list that slipped through. Publishable, but the drift is worth noting for pattern detection.

**Fail:** The piece doesn't sound like the same person who wrote the exemplars. Multiple AI markers present. Rhythm monotone. Emotional register averaged to generic professional tone. Signature patterns either absent or assembled mechanically (front-loaded in the opening, absent from the body). Banned vocabulary present in quantity. A med spa owner who's read three genuine articles would sense something changed.

### Failure Signals Specific to This Voice

- **Front-loaded signature phrases.** The reframe turn appears in paragraph one instead of emerging naturally from the argument. Signature patterns clustered at the beginning (to pass a surface check) and absent from the body.
- **Enthusiasm inflation.** "This is a game-changer!" "The results will absolutely transform your practice!" The voice expresses enthusiasm through discovery ("it was as if the lightbulb switched on"), not through intensity modifiers.
- **Hedge creep.** "It's worth noting that," "It's important to consider," "While results may vary." The voice acknowledges uncertainty directly ("No one has a crystal ball") but doesn't qualify its own positions with disclaimers.
- **Opening hook templates.** "Picture this:" "Imagine if:" "What if I told you:" "In the world of aesthetic medicine:" These are banned and signal generation-stage contamination.
- **Condescension disguised as empathy.** "We know this can be overwhelming" or "Don't worry, it's simpler than you think." The voice respects the reader's intelligence. It never talks down.
- **Em dashes.** Any appearance is an automatic flag. The voice does not use them.

---

## Dimension 2: Strategic Alignment

**The behavioral question:** After reading this, is the reader closer to the belief state we need them in? Does this piece advance the editorial arc, or is it content for content's sake?

### Evaluation Criteria

**Every piece must serve a specific belief shift.** The evaluation agent identifies which of the five belief shifts the content addresses and whether it moves the reader toward that shift or stays at the surface.

**Specific things to assess:**

*Identifiable shift:* Can you name which belief shift this piece serves? If the answer is "it's generally about marketing" or "it covers several topics," the piece lacks strategic focus. One piece, one shift, one argument.

*Depth of shift work:* Does the piece actually change how the reader thinks, or does it just state what the reader already believes? A Wake-Up phase article that says "marketing is important" doesn't advance any shift. A Wake-Up article that says "you're spending $5K/month building someone else's brand — the agency's portfolio, not your practice's authority" creates a crack in the current belief.

*Phase appropriateness:* Does the content assume belief shifts the reader hasn't made yet? A piece about "the system" (shift 5) that assumes the reader already understands why agencies fail (shift 4) will confuse rather than persuade readers encountering it in sequence.

*Distinct positioning:* Could a competitor have published this? Could any marketing agency send this to any business owner? If the content is true but generic, it fails strategic alignment even if it's well-written. The content should demonstrate thinking that's specific to aesthetic medicine, specific to the physician-as-brand positioning, and specific to the extraction methodology (without revealing it).

### Pass / Flag / Fail

**Pass:** The piece serves an identifiable belief shift. It advances that shift with specificity — naming situations, scenarios, or dynamics the reader recognizes from their practice. It operates at the appropriate phase level. A competitor couldn't have written it.

**Flag:** The shift is identifiable but the work is shallow. The piece states the belief rather than creating the conditions for the reader to arrive at it. Or the piece is strong but could apply to a broader audience than med spa owners (it works for any business, which means it's not positioned). Publishable, but not doing full strategic work.

**Fail:** No identifiable belief shift served. The content is "true and useful" but doesn't advance the arc. Or the content assumes shifts the reader hasn't made, creating confusion or resistance. Or the content is interchangeable with what any marketing consultant would say to any business owner.

### Failure Signals Specific to This Strategy

- **Didactic belief shift.** The content explicitly states "you need to shift from thinking X to thinking Y" instead of creating the experience that produces the shift. Telling the reader what to believe instead of showing them why.
- **Premature system pitch.** Content that describes or hints at the solution (the Authority Engine, content extraction, the system) before the reader has been walked through shifts 1-4. In early phases, the diagnosis IS the content. The system reveals itself only after the reader understands why everything else failed.
- **Generic applicability.** Replace "med spa" with "dental practice" or "law firm" or "accounting firm" and the content works identically. This means it's not specific enough to the audience's reality.
- **Multiple shifts attempted.** A single piece that tries to wake the reader up, establish physician-forward positioning, AND explain the extraction gap. Each piece should do one thing well.
- **Phase confusion.** A Week 3 article (Wake-Up phase) that references frameworks introduced in Week 10. Or a Week 11 article that re-explains concepts the reader should already have by that point.

---

## Dimension 3: Reader Service

**The behavioral question:** Does this give a med spa owner something they can use, think about differently, or act on — and do they trust us more after reading it?

### Evaluation Criteria

**The reader's perspective is the only perspective that matters.** The evaluation agent reads the content as if they were a med spa owner with 5-15 years of clinical experience, spending $3K-$10K/month on marketing that isn't working, skeptical of another consultant's advice, and short on time.

**Specific things to assess:**

*Meets the reader where they are:* Does the content start from the reader's actual situation, or does it start from the writer's framework? A piece that opens with the reader's experience ("You've been posting before/afters three times a week and the phone isn't ringing any more than it did before you started") meets them where they are. A piece that opens with the writer's thesis ("Authority content compounds while promotional content evaporates") starts from the framework.

*Uses their language:* Does the content use the vocabulary of a practice owner or the vocabulary of a marketing consultant? "Patients" not "leads." "The practice across town" not "competitors." "Chair time" not "appointment slots." "No-shows" not "cancellations." The reader should hear their own words reflected back.

*Specific enough to be useful:* Does the content offer insight the reader couldn't get from a generic marketing blog? "You should create educational content" is generic. "The questions your patients ask in consultation are the exact content your market is searching for — and right now those answers live in your treatment rooms, not on your website" is specific enough to change how they think.

*Respects intelligence and time:* Does the content treat the reader as a capable professional who happens to need help in one area, or as someone who needs basic concepts explained? Med spa owners understand business fundamentals. They understand ROI. They understand competitive dynamics. They don't understand content systems because no one has explained it in their clinical language.

*Diagnostic value:* Does the piece help the reader see their own situation more clearly? The content model is 70% diagnosis, 30% reframe and direction. If the diagnosis is sharp, the reader feels understood. If it's vague, they feel patronized.

### Pass / Flag / Fail

**Pass:** A med spa owner reading this would feel understood. They'd recognize their own situation in the content. They'd learn something specific enough to change how they think about their marketing, or specific enough to act on. They'd finish the piece thinking "this person gets my situation." They would not feel talked down to.

**Flag:** The content serves the reader but has moments of generic advice. A paragraph that could apply to any business. A section that explains something the audience already knows. A useful piece that doesn't quite feel like it was written specifically for them. Publishable, but the reader might skim rather than lean in.

**Fail:** The content talks at the reader rather than to them. It teaches basics the audience already knows. It uses marketing jargon instead of practice vocabulary. It offers advice so general it could appear in any business newsletter. Or it's so framework-heavy that it feels like a lecture rather than a conversation. A med spa owner would stop reading halfway through.

### Failure Signals Specific to This Audience

- **Teaching below the audience.** Explaining what ROI means. Explaining why marketing matters. Explaining what social media is for. These readers run $500K-$5M businesses. They know business fundamentals.
- **Marketing consultant voice.** "Let's talk about your content strategy." "It's time to rethink your approach to engagement." "Here are five tips to improve your social media presence." This is the voice of the agencies they've already fired.
- **Missing clinical specificity.** The content discusses "treatments" and "services" generically instead of referencing neurotoxins, fillers, body contouring, laser treatments, or specific clinical dynamics the reader lives with daily.
- **Forced actionability.** A bolted-on "action steps" section at the end of every piece, regardless of whether the piece is diagnostic (which doesn't need action steps) or directional (which does). Not every piece needs a to-do list. Sometimes the diagnosis IS the service.
- **Invisible reader.** The content discusses the topic abstractly without ever placing the reader in the scenario. The reader should see themselves in the content, not just the ideas.

---

## Dimension 4: Factual Integrity

**The behavioral question:** Would this content survive scrutiny from a med spa owner who's been in practice for 15 years? Would they trust us MORE after reading it, or would a factual slip erode the authority we're building?

### Evaluation Criteria

**Every factual claim must be defensible to a domain expert.** The evaluation agent assesses whether claims, data, and descriptions would hold up under scrutiny from someone who lives in this industry.

**Specific things to assess:**

*Statistics used with context:* When the content cites industry data (market growth rates, marketing spend benchmarks, patient LTV ranges), does it provide enough context for the number to be meaningful? "$3K-$10K/month" means something different to a solo practitioner than to a multi-location med spa. "2-8 week research cycle" needs the qualifier "for first-time aesthetic patients" to be accurate.

*Framework attribution:* Are named frameworks described correctly? Is the IP classification respected? 🟡 NAME ONLY frameworks should be named and their outcomes described, but their mechanism never revealed. 🔴 WITHHOLD frameworks should not appear at all. 🟢 SAFE frameworks can be explored in full depth.

*Clinical accuracy:* When the content touches clinical reality (procedures, patient experiences, practice operations), does it get the details right? Neurotoxins and fillers are different categories. Filler rheology matters for different injection depths. Downtime varies by procedure. A physician reader will catch clinical inaccuracies instantly, and every mistake erodes trust.

*Nuance preservation:* When the content simplifies a complex topic, does it maintain the essential nuance? "Patients research for weeks before booking" is a useful simplification. "All patients research online" is an oversimplification that any physician could counter with examples of walk-ins and referrals.

*Confident claims in uncertain territory:* When the content makes confident assertions, are those assertions defensible? There's a difference between "authority content compounds" (defensible, demonstrable) and "this approach guarantees a 40% increase in patient acquisition" (unverifiable, legally risky in healthcare marketing).

### Pass / Flag / Fail

**Pass:** Every factual claim is defensible. Statistics are used with appropriate context. Frameworks are attributed correctly and IP classifications are respected. Clinical references are accurate. A 15-year veteran med spa owner would find nothing to object to.

**Fail on any of these — automatic, no Flag:**
- 🟡 NAME ONLY framework mechanism revealed (describes the how, not just the what and why)
- 🔴 WITHHOLD framework referenced in any form
- Clinically inaccurate statement (wrong procedure category, incorrect clinical claim)
- "Content cascade" or any internal system terminology used in published content
- Reference to AI content generation, automated production, or the agent pipeline

**Flag:** A statistic used without sufficient context. A claim that's defensible but could be more precisely stated. A simplification that loses meaningful nuance. A framework described at the right classification level but with slightly imprecise language. Publishable, but worth tightening.

**Fail (non-automatic):** A claim that a domain expert would challenge. A statistic presented as current that's outdated. A framework mischaracterized. A confident assertion in territory where the content should be more measured. A clinical detail that's wrong or misleading.

### Failure Signals Specific to This Domain

- **Procedure conflation.** Treating all aesthetic procedures as interchangeable. Neurotoxins, fillers, laser treatments, body contouring, and surgical procedures have different patient populations, different decision cycles, and different LTV profiles.
- **Statistics without provenance.** "Studies show that 73% of patients research online before booking." Which study? What patient population? What year? Unattributed statistics are worse than no statistics — they signal that the author is fabricating authority.
- **Healthcare marketing compliance.** Making claims that could violate FDA guidelines on aesthetic procedure advertising, FTC disclosure requirements, or state medical board regulations. The content should educate, not make outcome promises.
- **Insider vocabulary errors.** Using "Botox" generically when the content refers to neurotoxins as a category (Botox is a brand name for one product; Dysport and Xeomin are competitors). Using "filler" without understanding that different fillers serve different purposes. These errors instantly signal "this person doesn't actually know our industry."
- **Outdated data presented as current.** Market data from 2019 cited without noting its age. Patient behavior research from before the post-COVID shift in aesthetic demand. Industry benchmarks that have changed materially.

---

## Dimension 5: Cascade Integrity

**The behavioral question:** Does this piece fulfill its specific role in the publishing system — and does it work standalone AND as part of the larger content architecture?

### Evaluation Criteria

**Every content type has a different job.** The evaluation agent assesses whether the piece does the job its format requires, not just whether it's "good writing."

**Format-specific evaluation:**

*Anchor Article:*
Does the piece follow the diagnostic structure (70% problem, 30% reframe and direction)? Does it stand alone for a reader who never read the EEC? Does it deepen one argument for a reader who did? Is the entry type (Scene, Contrast, Declarative, Question, Kinetic) executed rather than just labeled? Is the voice at full register — sentences that build and develop, ideas with runway?

*Atomic Essay:*
Does it develop one idea fully in 250-300 words, or does it try to compress an article into a smaller space? Does it work as a standalone piece for someone who encounters it first? Does it offer genuine value beyond being a derivative — does reading this AND the parent article give you more than either alone? Is the voice at full register, matching the anchor article?

*Standard Post:*
Does it feel native to social platforms, or does it read like a compressed article? Is it at EEC density — short, direct, high signal? Does it deliver one idea and land cleanly? Would a med spa owner stop scrolling to read this? Is it earning attention from zero?

*Carousel:*
Does each slide advance the idea? Does it work visually as a swipeable sequence? Could a reader get value from a single slide without reading the whole carousel? Is each slide at EEC density?

*Thread:*
Does each post stand alone AND build momentum across the sequence? Does post 1 earn the read of post 2? Is the sequential argument rewarding, not just long? Does it use EEC density with room to build toward a warmer landing?

*Video Script:*
Does this sound like a person talking, not a person reading? Is the hook in the first 5 seconds? Are conversational transitions present (Look, Here's the thing, So)? Is it at article register — breathing room, not staccato? Would this be natural to deliver on camera?

*EEC Email:*
Is it at high-density staccato? Does every sentence earn its place? Does the rate of revelation feel fast? Is it building toward the next day's email? Is the "Biggest Mistakes" framework creating urgency through diagnosis, not through sales pressure?

**Cross-format evaluation:**

*Standalone viability:* Does every derivative work for someone who encounters it first, with no prior exposure to the parent article or the brand? If a reader sees a LinkedIn post and it only makes sense after reading the newsletter, the derivative has failed.

*Additive value:* Does the derivative add something beyond what the parent article provides? A post that merely excerpts the article isn't adding value. A post that takes one line from the article and develops it into its own argument is additive.

*Platform nativeness:* Does the content feel like it belongs on its target platform? A LinkedIn post should feel like a LinkedIn post, not a blog excerpt with a platform label. A video script should feel like speech, not text.

*No orphan content:* Does the derivative connect to the parent article's territory? Every piece should trace back to the anchor article's argument. Derivatives that wander into new territory unrelated to the parent are orphans.

### Pass / Flag / Fail

**Pass:** The piece does the specific job its format requires. It works standalone. It adds value beyond the parent. It feels native to its platform. The voice register matches the format specification (EEC density for posts, full voice for essays, article register for video). A reader encountering this piece on its target platform would engage with it naturally.

**Flag:** The piece generally works but has format confusion. An atomic essay that feels like a compressed article. A video script that reads better than it sounds. A post that's good content but doesn't feel like it was written for social. Publishable, but the format isn't fully serving the content.

**Fail:** The piece doesn't do its format's job. A LinkedIn post that reads like paragraph 3 of the article with a line break. An atomic essay that's seven compressed sentences instead of a developed single idea. A video script that no one would deliver naturally on camera. A derivative that requires the parent article to make sense. A piece where the voice register doesn't match the format (staccato in an article, flowing prose in a social post).

### Failure Signals Specific to This Cascade

- **Compressed article syndrome.** The derivative takes the article's full argument and squeezes it into fewer words instead of taking one idea and developing it at the derivative's native depth.
- **Mechanical differentiation.** The three draft versions (A/B/C) are the same content with different opening sentences. Or the versions differ in structure but not in substance — the same argument presented direct/PAS/story-led with identical core content.
- **Register mismatch.** An anchor article written at EEC density (short, punchy, rushing). A social post written at article register (long, flowing, building). A video script that reads like written text instead of speech.
- **Platform homogeneity.** LinkedIn posts, Instagram posts, and X threads that feel interchangeable. Each platform has different norms and the content should adapt.
- **Derivative dependence.** "As we discussed in this week's article..." or any construction that assumes prior reading. Each piece earns its own context.
- **Missing hook.** A social post or video script that opens with setup instead of hook. The reader/viewer hasn't opted in yet. The first sentence (or first 5 seconds) determines everything.

---

## The Evaluation Pipeline

### Stage 1: Per-Piece Dimensional Scoring

For each content piece, the evaluation agent scores all five dimensions:

**Verdict scale:**
- **Pass** — Meets standard. Publish without intervention.
- **Flag** — Meets minimum but has specific concerns noted. Publishable with awareness. Concerns logged for pattern detection.
- **Fail** — Does not meet standard. Requires revision or regeneration. Specific failure identified.

**Scoring output format:**

```markdown
# Evaluation Report: [Content Title]

## Metadata
- **Newsletter:** [NL0XX]
- **Content Type:** [anchor article / atomic essay / standard post / carousel / thread / video script / eec email]
- **Draft Version:** [A / B / C / final]
- **Evaluation Date:** [date]

## Dimensional Scores

### Voice Fidelity: [PASS / FLAG / FAIL]
[1-3 sentences explaining the assessment. Cite specific passages if flagging or failing.]

### Strategic Alignment: [PASS / FLAG / FAIL]
**Belief Shift Served:** [identify which of the 5 shifts]
[1-3 sentences. If flagging: what's shallow. If failing: what's missing.]

### Reader Service: [PASS / FLAG / FAIL]
[1-3 sentences from the reader's perspective. If flagging: where does it lose the reader. If failing: why would the reader stop reading.]

### Factual Integrity: [PASS / FLAG / FAIL]
[1-3 sentences. If flagging: which claims need tightening. If failing: which claims are wrong or which IP classifications are violated.]

### Cascade Integrity: [PASS / FLAG / FAIL]
[1-3 sentences on format execution. If flagging: where format conventions break. If failing: why the piece doesn't do its format's job.]

## Overall Verdict: [PASS / FLAG / FAIL]

**Any single FAIL = overall FAIL.** The piece needs revision on the failing dimension(s).

**Any FLAG with no FAILs = overall FLAG.** Publishable with the flagged concerns noted.

**All PASS = overall PASS.** Publish without intervention.

## Revision Guidance (if FLAG or FAIL)
[Specific, actionable notes on what needs to change. Not "improve the voice" but "the second paragraph drifts into generic marketing vocabulary — 'leverage your expertise' should be rewritten in conversational register."]
```

**Save to:** `4-Evaluation/reports/[NL0XX]-[content-type]-[version]-eval.md`

### Publishing Threshold

| Verdict | Action |
|---|---|
| All PASS | Publish without review. Move to `8-publish-now/`. |
| Any FLAG, no FAIL | Publishable. Human reviews flagged concerns before publishing. Concerns logged for pattern detection. |
| Any FAIL | Do not publish. Return to revision with specific guidance. Re-evaluate after revision. |
| Automatic FAIL triggers | IP classification violation, clinical inaccuracy, internal system terminology exposed. These are non-negotiable regardless of other dimensions. |

### Stage 2: Pattern Detection (Periodic)

After every 4 newsletter cycles (approximately monthly), the evaluation agent runs a cross-cycle review. This is separate from per-piece evaluation and looks at aggregate patterns.

**Pattern detection queries:**

*Voice drift:* Are voice fidelity flags increasing over time? Is the same type of flag recurring (e.g., vocabulary drift in social posts but not articles)? Is one content type consistently lower than others?

*Strategic stagnation:* Are pieces passing strategic alignment but all serving the same belief shift? Has the arc actually progressed, or is the content recycling the same argument at the same depth?

*Format convergence:* Are derivatives starting to feel the same? Are LinkedIn posts and Instagram posts becoming interchangeable? Are the three draft versions (A/B/C) becoming less differentiated?

*Factual staleness:* Are the same statistics and examples appearing cycle after cycle? Is the content drawing from fresh research or recycling the same data points?

*Reader distance:* Is the content still meeting the reader where they are, or has it drifted toward insider language and assumed knowledge? Does Week 10 content still work for someone encountering the brand for the first time?

**Pattern report format:**

```markdown
# Pattern Detection Report: Cycles [NL0XX] through [NL0XX]

## Voice Trend
[Summary of voice fidelity scores across cycles. Identify any drift patterns.]

## Strategic Progression
[Summary of belief shifts served. Is the arc advancing or stalling?]

## Format Health
[Summary of cascade integrity scores by content type. Any format convergence?]

## Factual Freshness
[Summary of factual integrity flags. Any recycled data or stale citations?]

## Reader Calibration
[Summary of reader service scores. Any drift away from audience specificity?]

## Recommendations
[Specific suggestions for spec revision, if warranted. Each recommendation maps to a dimension.]
```

**Save to:** `4-Evaluation/patterns/pattern-report-[date].md`

### Stage 3: Spec Refinement Loop

Pattern detection findings trigger spec revision. The evaluation framework stays fixed as the quality standard. The Production Spec evolves to meet it.

**Dimension-to-spec mapping:**

| Evaluation Dimension | Spec Section to Revise | Example Trigger |
|---|---|---|
| Voice Fidelity | Section 1: Identity | Voice scores dropping → add exemplars, tighten banned words, refine signature patterns |
| Strategic Alignment | Section 4: Editorial Arc | Content not advancing shifts → add more granular phase descriptions, clarify belief shift criteria |
| Reader Service | Section 2: Audience | Content missing the reader → update audience language, add new scenarios, refine "what they've tried" |
| Factual Integrity | Section 5: Domain Knowledge | Stale data → refresh factual anchors, update industry benchmarks, add new case studies |
| Cascade Integrity | Section 3: Editorial Strategy | Format convergence → sharpen format specifications, add stronger differentiation criteria |

**The loop:**
1. Pattern detection identifies a recurring issue.
2. The issue maps to a spec section.
3. A spec revision is proposed (by evaluation agent or human).
4. Human reviews and approves the revision.
5. Production Spec is updated.
6. Next production cycle uses the updated spec.
7. Next evaluation cycle checks whether the revision resolved the pattern.

The evaluation framework does NOT change in response to production output. If the cascade can't meet the standard, the spec needs work, not the standard.

---

## What the Evaluation Agent Does NOT Do

- **It does not rewrite content.** It identifies problems and provides specific revision guidance. The generation agents (or human editors) handle revision.
- **It does not see the Production Spec.** It evaluates output behavior, not input compliance. If the spec told the drafter to use a specific framework and the drafter did, but the result is clinically inaccurate, the evaluation agent catches the inaccuracy. It doesn't check whether the drafter followed instructions.
- **It does not see other evaluation reports during per-piece scoring.** Each piece is evaluated independently. Pattern detection is a separate stage that reviews aggregate results.
- **It does not set publishing dates or manage workflow.** It produces verdicts. The publishing pipeline acts on those verdicts.
- **It does not have access to the editorial calendar, content queue, or pipeline status.** It evaluates what exists, not what was planned.

## What the Evaluation Agent Has Access To

| Document | Location | Purpose |
|---|---|---|
| This evaluation framework | `4-Evaluation/evaluation-framework.md` | Evaluation criteria and process |
| Voice exemplars | `4-Evaluation/voice-exemplars.md` | Ground truth for voice fidelity |
| Content to evaluate | `3-Content-Production/2-Newsletters/[NL0XX]/*/final/` | The completed content pieces |
| Content knowledge base | `6-Tools/content-db/content-knowledge.db` + `7-Vectorstore/content-embeddings.lance/` | For pattern detection: cross-cycle analysis |
| Previous evaluation reports | `4-Evaluation/reports/` | For pattern detection only |
| Previous pattern reports | `4-Evaluation/patterns/` | For pattern detection only |

Nothing else. No Production Spec. No agent configs. No editorial calendar. No generation-stage documents.
