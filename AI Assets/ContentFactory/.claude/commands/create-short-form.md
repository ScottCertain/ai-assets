# Create Short-Form Content

Generate short-form content (standard posts, carousels, threads) from a completed newsletter and its atomic essays.

## Usage

**Interactive mode:**
```
/create-short-form [newsletter-folder-path]
```

**Autonomous mode:**
```bash
claude --dangerously-skip-permissions -p '/create-short-form [newsletter-folder-path]'
```

## Example
```
/create-short-form 3-Content-Production/2-Newsletters/NL002_question-bank
```

## Requirements
- Newsletter folder must contain:
  - `1-articles/final/article-final.md` (completed newsletter)
  - `2-atomic-essays/drafts/` with 7 essay draft files

## Pipeline
This command runs three agents in sequence:

### Step 1: SF Planner
**Agent:** `.claude/agents/sf-planner.md`
**Output:** `4-short-form-posts/sf-plan.md`
- Extracts 7 ideas from newsletter for standard posts
- Fuses all 7 atomic essays
- Extracts 2 carousel concepts from fused essays
- Extracts 2 thread concepts from fused essays
- Assigns Welsh/Cole/Priestley frameworks strategically

### Step 2: SF Drafter
**Agent:** `.claude/agents/sf-drafter.md`
**Output:**
- `4-short-form-posts/drafts/` (7 files, 3 versions each)
- `5-carousels/drafts/` (2 files, 3 versions each)
- `6-threads/drafts/` (2 files, 3 versions each)

Creates 33 total drafts:
- 21 standard post versions (7 posts × 3)
- 6 carousel versions (2 carousels × 3)
- 6 thread versions (2 threads × 3)

### Step 3: SF Quality Checker
**Agent:** `.claude/agents/sf-quality-checker.md`
**Output:**
- `4-short-form-posts/quality-report.md`
- Updates `8-Workflows/framework-performance.md`

Validates all drafts, recommends best versions, logs framework usage.

## Final Output Structure
```
[newsletter-folder]/4-short-form-posts/
├── sf-plan.md
├── drafts/
│   ├── NL0XX-SP01_drafts.md
│   ├── NL0XX-SP02_drafts.md
│   └── ... (7 files)
├── final/
│   └── (empty until human promotes selected versions)
└── quality-report.md

[newsletter-folder]/5-carousels/
├── drafts/
│   ├── NL0XX-CAR01_drafts.md
│   └── NL0XX-CAR02_drafts.md
└── final/
    └── (empty until human promotes selected versions)

[newsletter-folder]/6-threads/
├── drafts/
│   ├── NL0XX-THR01_drafts.md
│   └── NL0XX-THR02_drafts.md
└── final/
    └── (empty until human promotes selected versions)
```

## Human Actions After Pipeline
1. Review `quality-report.md` for recommendations
2. Read recommended versions in each `drafts/` folder
3. Make final selections
4. Copy selected versions to the corresponding `final/` folders
5. Schedule posts according to cascade cadence
6. After publication, update `8-Workflows/framework-performance.md` with engagement metrics

## Git Commit (Optional)

After the pipeline completes successfully, commit the short-form content:

```bash
git add 3-Content-Production/2-Newsletters/[newsletter-folder]/4-short-form-posts/
git add 3-Content-Production/2-Newsletters/[newsletter-folder]/5-carousels/
git add 3-Content-Production/2-Newsletters/[newsletter-folder]/6-threads/
git commit -m "Add short-form content for: [Newsletter Title] ([Newsletter ID])"
git push
```
