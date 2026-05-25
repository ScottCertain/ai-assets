# Write Newsletter

Run the newsletter production pipeline from topic to quality-checked draft.

## Usage

**Default:**
```
/write-newsletter "Your topic idea here"
```

**Reset mode (overwrite existing content):**
```
/write-newsletter "NL001" --reset
```

## Flags

| Flag | Output | Requires |
|------|--------|----------|
| *(none)* | Authority Article | Topic or calendar week |
| `--reset` | Clear existing content and regenerate from scratch | Existing NL folder (by ID or title match) |

## Pipeline Tracking

Each agent updates `pipeline-status.md` in the newsletter folder. This file tracks:
- Progress through each step (with timestamps and durations)
- Current state and next action
- Revision history with issue counts
- Sources used

You can check `pipeline-status.md` at any time to see where the pipeline stands.

## Process

### Flag Detection

First, check which flags were provided:

**If `--reset` flag:**
1. Locate the existing newsletter folder by ID (e.g., `NL001`) or title match in `3-Content-Production/2-Newsletters/`
2. If no folder found: **Stop with error.** Display: "No existing newsletter found for '[input]'. Use `/write-newsletter "Topic"` without `--reset` to create a new newsletter."
3. **Preserve:** `_references/` folder (research sources)
4. **Clear regeneratable content:**
   - Delete `1-articles/outline.md`
   - Delete `1-articles/final/article-final.md`
   - Clear `1-articles/drafts/` folder
   - Clear `7-quality-reports/` folder
5. **Reset `pipeline-status.md`:** Set all steps to "Pending"
6. Continue to the full pipeline below

**If no flag (default):**
Execute the full pipeline below.

---

### Full Pipeline

Execute these agents in sequence, passing the newsletter folder path between them:

### 1. Brief Validation
Run `@newsletter-planner` with the provided topic.
- Creates folder structure at `3-Content-Production/2-Newsletters/[newsletter-id]_[topic-slug]/`
- Initializes `pipeline-status.md`
- Validates and produces `1-articles/outline.md` (brief from editorial calendar)
- Updates status: Brief Validator Done

### 2. Research
Run `@newsletter-researcher` with the newsletter folder path.
- Extracts EEC source material to `_references/eec-extracts.md`
- Conducts web research and SEO competitive scan
- Populates `_references/sources/` with sidecar files
- Produces `research.md` with source links
- Updates status: Researcher Done, populates Sources Used

### 3. Research Validation
Run `@newsletter-research-checker` with the newsletter folder path.
- Verifies all URLs are accessible (200 status)
- Spot-checks quotes against source pages
- Validates cross-references and structure
- Produces `7-quality-reports/research-validation.md`
- Updates status: Research Check Done

**If FIX REQUIRED:**
- Return to Researcher to fix dead URLs or unverified quotes
- Re-run Research Checker after fixes
- Loop until PASS

### 4. Drafting
Run `@newsletter-drafter` with the newsletter folder path.
- Reads outline (brief), research, EEC extracts, and Production Spec
- Uses title from the brief as article title
- Produces `1-articles/drafts/draft-v1.md`
- Updates status: Drafter Done

### 5. Quality Check
Run `@newsletter-quality-checker` with the newsletter folder path.
- Evaluates draft against criteria (entry type, voice, structure, IP compliance, SEO, EEC alignment)
- Produces `7-quality-reports/qc-v1.md`
- Returns verdict: PASS, REVISE, or REWRITE
- Updates status: Quality Check Done, records verdict in Revision History

### 6. Revision Loop
If verdict is REVISE:
1. Run `@newsletter-reviser` with the newsletter folder path
2. Run `@newsletter-quality-checker` again
3. Repeat until PASS or 3 iterations
4. Each cycle updates Revision History

If verdict is REWRITE:
- Flag for human intervention
- Update status: "Needs intervention"
- Summarize the fundamental issues in Notes

If verdict is PASS:
- Copy final draft to `1-articles/final/article-final.md`
- Update status: "Article complete"
- Pipeline is complete. Ready for human review.

## Output Summary

When complete, display the final `pipeline-status.md` showing:

```markdown
# Pipeline Status: med-spa-instagram_NL001

## Progress
| Step | Status | Completed | Duration |
|------|--------|-----------|----------|
| Brief Validator | Done | 2026-02-20 10:23 | 45s |
| Researcher | Done | 2026-02-20 10:25 | 2m 12s |
| Research Check | Done | 2026-02-20 10:26 | 38s |
| Drafter | Done | 2026-02-20 10:30 | 3m 05s |
| Quality Check | Done | 2026-02-20 10:33 | 1m 18s |
| Reviser | Done | 2026-02-20 10:35 | 1m 45s |

## Current State
- **Status:** Complete
- **Verdict:** PASS
- **Next Action:** Human review

## Article Metadata
- **Newsletter ID:** NL001
- **Topic:** Why Your Med Spa's Instagram Looks Like Every Other Med Spa's Instagram
- **Calendar Week:** Week 1
- **Phase:** Wake-Up
- **Entry Type:** Scene
- **Target Keyword:** med spa instagram

## Revision History
| Cycle | Verdict | Issues Found | Issues Fixed |
|-------|---------|--------------|--------------|
| 1 | REVISE | 3 | 3 |
| 2 | PASS | 0 | --- |

## Sources Used
| Title | URL |
|-------|-----|
| Med Spa Social Media Study | https://example.com/article |
| Instagram Algorithm Research | https://example.com/algorithm |

## Notes
Calendar topic from editorial calendar Week 1
```

Then provide:
1. Newsletter ID: `NL001` (or `NL-AH001` for ad-hoc)
2. Path to output: `3-Content-Production/2-Newsletters/[folder]/1-articles/final/article-final.md`
3. Path to pipeline status: `3-Content-Production/2-Newsletters/[folder]/pipeline-status.md`

## Error Handling

If any agent fails:
- Update `pipeline-status.md` with error state
- Add failure details to Notes section
- Report which agent failed and why
- Suggest how to resume manually

## Resuming a Failed Pipeline

If the pipeline stops, you can resume from any point:
1. Check `pipeline-status.md` to see current state
2. Run the next agent manually with the newsletter folder path
3. The agent will update status and continue the chain
