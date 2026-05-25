# Create Atomic Essays

Generate seven atomic essays from a completed newsletter.

## Usage
```
/create-atomic-essays [newsletter-folder-path]
```

## Example
```
/create-atomic-essays 3-Content-Production/2-Newsletters/NL002_question-bank
```

## Requirements
- Newsletter folder must contain `1-articles/final/article-final.md` (completed newsletter)
- Newsletter folder should contain `research.md` (for enrichment)

## Pipeline
This command runs four agents in sequence:

### Step 1: AE Planner
**Agent:** `.claude/agents/ae-planner.md`
**Output:** `2-atomic-essays/ae-plan.md`
- Extracts 7 essay ideas from the newsletter
- Assigns essay types (Fracture/Proof Point/Micro-Method/Reframe)
- Sequences the 7-week cascade
- Defines actionable takeaway for each essay

### Step 2: AE Outliner
**Agent:** `.claude/agents/ae-outliner.md`
**Output:** `2-atomic-essays/outlines/NL0XX-AE01_outline.md` (7 files)
- Creates detailed outline for each essay
- Provides 3 hook options per essay
- Recommends 2-3 rhythm patterns per essay
- Maps the development arc

### Step 3: AE Drafter
**Agent:** `.claude/agents/ae-drafter.md`
**Output:** `2-atomic-essays/drafts/NL0XX-AE01_drafts.md` (7 files)
- Writes 3 draft versions per essay
- Each version uses different hook and rhythm
- Target 250 words (range 200-300)
- Includes Drafter Notes with strongest version recommendation

### Step 4: AE Quality Checker
**Agent:** `.claude/agents/ae-quality-checker.md`
**Output:** `2-atomic-essays/quality-report.md`
- Validates all drafts against Production Spec
- Checks 6 quality filters per version
- Recommends best version for each essay
- Flags issues for human review

## Final Output Structure
```
[newsletter-folder]/2-atomic-essays/
├── ae-plan.md
├── outlines/
│   ├── NL0XX-AE01_outline.md
│   ├── NL0XX-AE02_outline.md
│   └── ... (7 files)
├── drafts/
│   ├── NL0XX-AE01_drafts.md
│   ├── NL0XX-AE02_drafts.md
│   └── ... (7 files)
├── final/
│   └── (empty until human promotes selected versions)
└── quality-report.md
```

## Human Actions After Pipeline
1. Review `quality-report.md` for recommendations
2. Read recommended versions in `drafts/` folder
3. Make final selections
4. Copy selected versions to `final/` folder
5. Schedule essays for publication (8-day intervals)
