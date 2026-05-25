# Evaluate Newsletter

Run the external evaluation pipeline on a completed newsletter and its derivative content.

## Usage

**Evaluate everything (article + all derivatives):**
```
/evaluate-newsletter NL001
```

**Evaluate article only:**
```
/evaluate-newsletter NL001 --article
```

**Evaluate specific content type:**
```
/evaluate-newsletter NL001 --essays
/evaluate-newsletter NL001 --posts
/evaluate-newsletter NL001 --carousels
/evaluate-newsletter NL001 --threads
/evaluate-newsletter NL001 --video
```

**Autonomous mode:**
```bash
claude --dangerously-skip-permissions -p '/evaluate-newsletter NL001'
```

## Flags

| Flag | Scope |
|------|-------|
| *(none)* | Full evaluation: anchor article + all derivatives |
| `--article` | Anchor article only |
| `--essays` | Atomic essays only |
| `--posts` | Standard posts only |
| `--carousels` | Carousels only |
| `--threads` | Threads only |
| `--video` | Video scripts only |

## Prerequisites

- Newsletter cascade must be complete (content exists in `drafts/` or `final/` folders)
- `4-Evaluation/evaluation-framework.md` exists
- `4-Evaluation/voice-exemplars.md` exists
- `4-Evaluation/reports/` directory exists

## Process

### Step 1: Locate the Newsletter
Find the newsletter folder in `3-Content-Production/2-Newsletters/` matching the provided ID.

If no folder found: **Stop with error.** Display: "No newsletter found for '[input]'. Run `/content-cascade` first to create the content."

### Step 2: Verify Content Exists
Check that evaluable content exists based on the scope flag:

| Scope | Required Files |
|---|---|
| `--article` or default | `1-articles/final/article-final.md` |
| `--essays` or default | `2-atomic-essays/drafts/` (at least one file) |
| `--posts` or default | `4-short-form-posts/drafts/` (at least one file) |
| `--carousels` or default | `5-carousels/drafts/` (at least one file) |
| `--threads` or default | `6-threads/drafts/` (at least one file) |
| `--video` or default | `3-video-clips/drafts/` (at least one file) |

If `final/` versions exist, evaluate those instead of drafts. If neither drafts nor finals exist for a content type in the default (full) scope, skip that type and note it in the summary.

### Step 3: Run the Evaluation Agent
Invoke `@evaluation-agent` with:
- Newsletter folder path
- Content scope (from flags)

The agent reads its framework and exemplars from `4-Evaluation/`, then evaluates each piece across all five dimensions.

### Step 4: Review Output

The evaluation agent produces:

**Per-piece reports** saved to `4-Evaluation/reports/`:
- `[NL0XX]-anchor-article-eval.md`
- `[NL0XX]-ae-[NN]-version-[A/B/C]-eval.md`
- `[NL0XX]-post-[NN]-version-[A/B/C]-eval.md`
- `[NL0XX]-carousel-[NN]-version-[A/B/C]-eval.md`
- `[NL0XX]-thread-[NN]-version-[A/B/C]-eval.md`
- `[NL0XX]-video-[NN]-version-[A/B/C]-eval.md`

**Summary report** (full scope only):
- `[NL0XX]-summary-eval.md`

### Step 5: Display Results

After evaluation completes, display:

1. **Overall health:** total pieces evaluated, PASS/FLAG/FAIL counts and percentages
2. **Any FAILs:** list the piece and the failing dimension(s)
3. **Any FLAGs:** list the piece and the flagged dimension(s)
4. **Top revision priorities** from the summary report
5. **Path to summary report:** `4-Evaluation/reports/[NL0XX]-summary-eval.md`

## Output Example

```
Evaluation complete: NL001

Overall: 24 pieces evaluated
  PASS: 19 (79%)
  FLAG:  4 (17%)
  FAIL:  1 (4%)

FAIL:
  - POST-03 Version A: Cascade Integrity
    → Reads as compressed article, not native social post

FLAGS:
  - article-final.md: Reader Service
    → Second section uses marketing consultant voice
  - AE-02 Version B: Strategic Alignment
    → Belief shift identifiable but shallow
  - VIDEO-01 Version A: Voice Fidelity
    → Two sentences with flattened rhythm
  - POST-05 Version C: Reader Service
    → Insight too generic, could apply to any business

Top revision priorities:
  1. POST-03: Rewrite as native social post, not article excerpt
  2. article-final.md: Rewrite second section in practice owner vocabulary

Full report: 4-Evaluation/reports/NL001-summary-eval.md
```

## What This Command Does NOT Do

- It does not modify any content. Evaluation is read-only.
- It does not trigger revision. The human decides what to do with the verdicts.
- It does not access the Production Spec, editorial calendar, or agent configs.
- It does not replace the manufacturing QC that runs during the cascade. Those quality reports still live in `7-quality-reports/` inside the newsletter folder and check spec compliance. This command checks behavioral outcomes.

## Error Handling

If the evaluation agent encounters content it cannot evaluate (e.g., a draft file with no content, a corrupted file):
- Skip the piece
- Note it in the summary report as "Skipped: [reason]"
- Continue evaluating remaining pieces
