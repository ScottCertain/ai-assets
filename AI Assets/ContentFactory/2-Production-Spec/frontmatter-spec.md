# Frontmatter Specification

All content on scottcertain.com uses YAML frontmatter at the top of each Markdown file. The same schema applies to **articles**, **essays**, and **newsletters** — the fields are identical across all three content types.

## Required Fields

| Field | Type | Format | Description |
|---|---|---|---|
| `title` | string | Quoted | The display title of the content |
| `excerpt` | string | Quoted (see Excerpt Guidelines below) | Short description shown on cards and in meta tags |
| `category` | string | One of the allowed values | Content phase category (see below) |
| `publishedAt` | string | `"YYYY-MM-DD"` (ISO 8601) | Publication date used for sorting and display |

## Optional Fields

| Field | Type | Format | Description |
|---|---|---|---|
| `readingTime` | string | `"N min"` | Estimated reading time (e.g., `"3 min"`, `"5 min"`) |
| `targetKeyword` | string | Quoted | SEO target keyword for this article (e.g., `"med spa Instagram marketing"`) |
| `featured` | boolean | `true` or omit entirely | When `true`, the content may appear in featured/homepage sections |

## Allowed Categories

One of the following exact values (matching the quarterly phase arc):

- `Wake-Up`
- `Identity`
- `The Gap`
- `Broken Alternatives`
- `The System`

## Excerpt Guidelines

The excerpt appears on listing cards and in meta descriptions. It is NOT the opening paragraph of the article — it is a standalone snapshot that makes the reader want to click through.

### Principles

1. **Snapshot, not duplication.** The excerpt must not repeat or closely paraphrase the article's opening sentences. Readers see the excerpt on the card, then land on the article. If the first thing they read is the same thing they just read, it creates friction and feels redundant. Instead, compress and reframe the article's core tension into original language.

2. **Create a gap, don't resolve it.** A good excerpt names the problem and hints at the insight without giving away the answer. It should make the reader think "I need to read this" — not "I already got the point."

3. **Use the article's own vocabulary.** Pull specific, vivid language from the body of the article (not the opening). This grounds the excerpt in the piece's actual content rather than sounding like a generic summary.

4. **End with tension, not resolution.** The last clause should point toward the article's key insight without stating it outright. Phrases like "here's why" or "and you're not capturing it" leave a thread to pull.

### Length by Content Type

| Type | Length | Rationale |
|---|---|---|
| **Articles** (800-1200 words) | 2-3 sentences | Enough room to set the scene and create a gap |
| **Essays** (250-300 words) | 1 sentence | Matches the brevity of the format — one sharp hook |
| **Newsletters** | 1-2 sentences | Similar to essays but may need slightly more context |

### Article Excerpt Example

Article body opens with:
> You scroll through your practice's Instagram. Then you scroll through the med spa three miles away. Same Canva graphics. Same "Book now!" Same before/after format.

Bad excerpt (duplicates the opening):
> "You scroll through three med spa feeds and they all look the same. Same Canva graphics. The problem isn't design — it's that every practice copies the same broken playbook."

Good excerpt (snapshot with gap):
> "Every practice in your market is running the same Instagram playbook: promotions, before/afters, Canva graphics with the logo. When everyone looks the same, the decision defaults to price. The practice that breaks the pattern isn't using better templates — she's doing something the templates can't replicate."

Why it works: Pulls detail from the body (not the opening), names the real problem, and ends on a hook ("something the templates can't replicate") without revealing the solution (physician-forward content).

### Essay Excerpt Example

Good (single sentence, sharp):
> "Your agency posts the same content template for every med spa on their roster, and your patients can tell."

Bad (too long for an essay, gives away the structure):
> "Your agency uses the same templates for every practice. Patients can't tell you apart from the chain med spa. The fix is physician-forward content that sounds like you, not a marketing playbook."

## File Naming

The filename becomes the URL slug. Use lowercase kebab-case:

```
content/articles/why-your-med-spa-instagram-looks-like-every-other.md  →  /articles/why-your-med-spa-instagram-looks-like-every-other
content/essays/trust-timeline-framework.md                              →  /essays/trust-timeline-framework
content/newsletters/med-spa-instagram.md                                →  /newsletter/med-spa-instagram
```

## Content Folders

Place each file in the correct folder based on its content type:

| Type | Folder |
|---|---|
| Articles | `content/articles/` |
| Essays | `content/essays/` |
| Newsletters | `content/newsletters/` |

## Article Example

```yaml
---
title: "Why Your Med Spa's Instagram Looks Like Every Other Med Spa's Instagram"
excerpt: "Every practice in your market is running the same Instagram playbook: promotions, before/afters, Canva graphics with the logo. When everyone looks the same, the decision defaults to price. The practice that breaks the pattern isn't using better templates — she's doing something the templates can't replicate."
category: Wake-Up
publishedAt: "2026-03-03"
readingTime: "4 min"
targetKeyword: "med spa Instagram marketing"
featured: true
---

# Why Your Med Spa's Instagram Looks Like Every Other Med Spa's Instagram

Body text goes here...
```

## Essay Example

```yaml
---
title: "The Trust Timeline: Why Patients Choose Before They Call"
excerpt: "By the time a patient picks up the phone, she's already spent two weeks deciding — and your content either built that trust or didn't."
category: Wake-Up
publishedAt: "2026-03-10"
readingTime: "2 min"
---

# The Trust Timeline: Why Patients Choose Before They Call

Body text goes here...
```

## Rules

1. **Do not use any fields not listed above.** Fields like `pillar`, `format`, `status`, `word_count`, `framework`, `calendarWeek`, `newsletterId`, or `date` are not recognized and will be ignored.
2. **Always quote the `title`, `excerpt`, `publishedAt`, and `targetKeyword` values** to avoid YAML parsing issues with special characters and colons.
3. **Use ISO date format** (`YYYY-MM-DD`), not human-readable dates like "January 20, 2026".
4. **The `featured` field should be omitted** (not set to `false`) when content is not featured.
5. **The first `#` heading in the body** should match the `title` field.
6. **The `targetKeyword` field should be omitted** when no SEO keyword is specified for the content (typically only anchor articles have target keywords).

## Version History

| Date | Change |
|------|--------|
| February 5, 2026 | Initial creation |
| February 20, 2026 | Authority Engine migration: Categories changed from pillars (Extraction, Positioning, etc.) to phases (Wake-Up, Identity, The Gap, Broken Alternatives, The System). Added optional `targetKeyword` field. Updated examples for aesthetic practice audience. Article word count range updated to 800-1,200. |
