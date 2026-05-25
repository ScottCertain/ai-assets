# Create Video Clips

Generate five video clip scripts (60-90 seconds each) from a completed newsletter and its atomic essays.

## Usage

**Interactive mode:**
```
/create-video-clips [newsletter-folder-path]
```

**Autonomous mode:**
```bash
claude --dangerously-skip-permissions -p '/create-video-clips [newsletter-folder-path]'
```

## Example
```
/create-video-clips 3-Content-Production/2-Newsletters/NL006_leverage-window
```

## Requirements
- Newsletter folder must contain:
  - `1-articles/final/article-final.md` (completed newsletter)
  - `2-atomic-essays/drafts/` with 7 essay draft files

## Pipeline
This command runs three agents in sequence:

### Step 1: VC Planner
**Agent:** `.claude/agents/vc-planner.md`
**Output:** `3-video-clips/vc-plan.md`
- Identifies 5 best moments from newsletter and essays
- Defines hook angles and target durations
- Assigns posting days (Monday-Friday)
- Ensures variety in tone and source

### Step 2: VC Drafter
**Agent:** `.claude/agents/vc-drafter.md`
**Output:** `3-video-clips/drafts/` (5 files, 3 versions each)

Creates 15 total script drafts. Each script includes:
- Hook (first 5 seconds)
- Body (main content)
- CTA (closing)
- Visual/B-roll notes
- On-screen text suggestions

Version approaches:
- **Version A:** Direct approach (lead with claim)
- **Version B:** Story/example lead
- **Version C:** Question/provocative lead

### Step 3: VC Quality Checker
**Agent:** `.claude/agents/vc-quality-checker.md`
**Output:** `3-video-clips/quality-report.md`

Validates:
- Word count vs. target duration
- Hook quality (scroll-stopping potential)
- Speakability (reads naturally aloud)
- Single idea focus
- CTA effectiveness
- Visual direction completeness

## Final Output Structure
```
[newsletter-folder]/3-video-clips/
├── vc-plan.md
├── drafts/
│   ├── NL0XX-VC01_drafts.md
│   ├── NL0XX-VC02_drafts.md
│   ├── NL0XX-VC03_drafts.md
│   ├── NL0XX-VC04_drafts.md
│   └── NL0XX-VC05_drafts.md
├── final/
│   └── (empty until human promotes selected versions)
└── quality-report.md
```

## Clip Specifications

| Clip | Duration | Word Count | Post Day |
|------|----------|------------|----------|
| VC01 | 60-90 sec | 150-225 words | Monday |
| VC02 | 60-90 sec | 150-225 words | Tuesday |
| VC03 | 60-90 sec | 150-225 words | Wednesday |
| VC04 | 60-90 sec | 150-225 words | Thursday |
| VC05 | 60-90 sec | 150-225 words | Friday |

## Human Actions After Pipeline
1. Review `quality-report.md` for recommendations
2. Read recommended script versions
3. Make final selections
4. Copy selected scripts to `final/` folder
5. Schedule filming sessions
6. Film talking head clips
7. Edit with suggested on-screen text and B-roll
8. Schedule posts per weekly cadence

## Git Commit (Optional)

After the pipeline completes successfully, commit the video clip scripts:

```bash
git add 3-Content-Production/2-Newsletters/[newsletter-folder]/3-video-clips/
git commit -m "Add video clip scripts for: [Newsletter Title] ([Newsletter ID])"
git push
```
