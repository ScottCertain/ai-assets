# Content Cascade

Create a complete newsletter, atomic essays, short-form content, and video clip scripts in one pipeline, with automatic Git commits after each phase.

## Usage

**Interactive mode (prompts for permissions):**
```
/content-cascade "Newsletter Title"
```

**Reset mode (overwrite existing content):**
```
/content-cascade "Newsletter Title" --reset
```

**Derivatives only (skip newsletter, run Pipelines 2-4):**
```
/content-cascade "NL013" --derivatives
```

**Derivatives reset (overwrite existing derivative content):**
```
/content-cascade "NL013" --derivatives --reset
```

**Autonomous mode (no prompts, runs to completion):**
```bash
claude --dangerously-skip-permissions -p '/content-cascade "Newsletter Title"'
```

**Autonomous derivatives mode:**
```bash
claude --dangerously-skip-permissions -p '/content-cascade "NL013" --derivatives'
claude --dangerously-skip-permissions -p '/content-cascade "NL013" --derivatives --reset'
```

> **Note:** Autonomous mode skips all permission prompts. Use only in sandboxed environments (DevContainers) where Git operations are safe to auto-execute.

## Example
```bash
# New newsletter + all derivatives
claude --dangerously-skip-permissions -p '/content-cascade "Why Your Med Spa Instagram Looks Like Every Other Med Spa Instagram"'

# Regenerate existing newsletter + all derivatives
claude --dangerously-skip-permissions -p '/content-cascade "NL001" --reset'

# Add derivatives to a newsletter that already has an article
claude --dangerously-skip-permissions -p '/content-cascade "NL013" --derivatives'

# Regenerate just the derivatives for an existing newsletter
claude --dangerously-skip-permissions -p '/content-cascade "NL013" --derivatives --reset'
```

## Flags

| Flag | Description |
|------|-------------|
| `--reset` | Clear existing content and regenerate from scratch. Use when applying new methodology or fixing issues. |
| `--derivatives` | Skip Pipeline 1 (newsletter). Run only Pipelines 2-4 (atomic essays, short-form, video clips). Requires existing `1-articles/final/article-final.md`. |

Flags can be combined: `--derivatives --reset` clears existing derivative content and regenerates it without touching the newsletter.

## Reset Mode Behavior

When `--reset` is passed:

1. **Identify existing folder:** Find the newsletter folder by ID (e.g., `NL001`) or title match in `3-Content-Production/2-Newsletters/`
2. **Preserve critical files:** Keep `_references/` folder (research sources)
3. **Clear regeneratable content:**
   - Delete `1-articles/outline.md` (will be regenerated)
   - Delete `1-articles/final/article-final.md` (will be regenerated)
   - Clear `1-articles/drafts/` folder
   - Clear `7-quality-reports/` folder
   - Clear `2-atomic-essays/` folder (except `final/` if human-reviewed content exists)
   - Clear `4-short-form-posts/` folder (except `final/`)
   - Clear `5-carousels/` folder (except `final/`)
   - Clear `6-threads/` folder (except `final/`)
   - Clear `3-video-clips/` folder (except `final/`)
4. **Reset pipeline-status.md:** Set all steps to "Pending"
5. **Run full pipeline:** Execute all pipelines from scratch
6. **Git commits:** Use "Regenerate" prefix in commit messages:
   - "Regenerate newsletter: [Title] ([ID])"
   - "Regenerate atomic essays for: [Title] ([ID])"
   - etc.

**Important:** The `final/` subfolders are preserved because they may contain human-reviewed and promoted content. If you want a complete reset including finals, manually delete those folders first.

## Derivatives Mode Behavior

When `--derivatives` is passed:

1. **Identify existing folder:** Find the newsletter folder by ID (e.g., `NL013`) or title match in `3-Content-Production/2-Newsletters/`
2. **Verify article exists:** Check that `1-articles/final/article-final.md` exists. If missing, **stop with error:** "No article found at `1-articles/final/article-final.md`. Run `/write-newsletter` first to create the article."
3. **If `--reset` also passed:** Clear derivative content:
   - Clear `2-atomic-essays/` folder (except `final/` if human-reviewed content exists)
   - Clear `4-short-form-posts/` folder (except `final/`)
   - Clear `5-carousels/` folder (except `final/`)
   - Clear `6-threads/` folder (except `final/`)
   - Clear `3-video-clips/` folder (except `final/`)
4. **Skip Pipeline 1 entirely.** Do not touch newsletter content or research.
5. **Run Pipelines 2-4 in parallel** (same as standard mode — see below)
6. **Git commit:** Single commit for all derivative content
   - Without `--reset`: "Add derivative content for: [Title] ([ID])"
   - With `--reset`: "Regenerate derivative content for: [Title] ([ID])"

**Important:** The `final/` subfolders in each derivative directory are preserved because they may contain human-reviewed and promoted content.

## What This Does

### Flag Detection

First, determine which mode to run:

**If `--derivatives` flag:**
1. Locate the newsletter folder by ID or title match
2. Verify `1-articles/final/article-final.md` exists
3. If `--reset` also passed: clear derivative folders (preserve `final/` subfolders)
4. Skip to **Pipelines 2-4: Derivative Content** below
5. After all pipelines complete, run **Git Commit 2** only

**If `--reset` flag (without `--derivatives`):**
1. Follow Reset Mode Behavior above
2. Run full pipeline (Pipeline 1 + Pipelines 2-4)

**If no flags (default):**
1. Run full pipeline (Pipeline 1 + Pipelines 2-4)

---

### Full Pipeline

Runs Pipeline 1 (newsletter creation with brief-driven workflow), then dispatches Pipelines 2-4 in parallel, with Git commits after each phase:

### Pipeline 1: Newsletter Creation
Executes the full newsletter workflow. The editorial calendar brief drives the entire process:

| Agent | Output |
|-------|--------|
| Brief Validator | `1-articles/outline.md`, folder structure |
| Researcher | `research.md`, `_references/eec-extracts.md`, `_references/sources/` |
| Research Checker | Validates URLs, repairs dead links, deposits to `research-references.db` |
| Article Drafter | `1-articles/drafts/draft-v1.md` |
| Quality Checker | `7-quality-reports/qc-v1.md` |
| Reviser | `1-articles/final/article-final.md` (website article) |

**Database Ingestion:** After `article-final.md` is created, ingest into the content knowledge base:
```bash
python 6-Tools/content-db/ingest.py --file 3-Content-Production/2-Newsletters/[newsletter-folder]/1-articles/final/article-final.md
```
If the database tools are not installed, skip this step. The article is the primary output regardless.

**Git Commit 1:** After `article-final.md` is created (Reviser PASS)

Execute these commands in sequence:
```bash
git add 3-Content-Production/2-Newsletters/[newsletter-folder]/ --all
git status
```
Verify: All newsletter files show as "new file" or "modified" (not "untracked").

```bash
git commit -m "Add newsletter: [Newsletter Title] ([Newsletter ID])"
```
Verify: Commit succeeds with a hash.

```bash
git push
```
Verify: Push succeeds with "branch -> branch" confirmation.

**On success (all three commands verified):**
- Newsletter Pipeline > Git Commit: "Done" with timestamp
- Git History > Newsletter row: commit message and hash from `git log -1 --oneline`

**On failure (do NOT stop pipeline):**
- Newsletter Pipeline > Git Commit: "Failed" with timestamp
- Git History > Newsletter row: "Failed: [error message]"
- Append alert to `8-Workflows/alerts.md`:
  ```
  | [next ID] | [timestamp] | Newsletter | Git Commit | Error | [error message] | [Newsletter ID] | No |
  ```
- Continue to Derivative Pipelines

### Pipelines 2-4: Derivative Content (Parallel)

Pipelines 2, 3, and 4 have **no dependencies on each other**. They all derive from `1-articles/final/article-final.md` independently. Dispatch all three simultaneously after Pipeline 1 completes.

**Execution strategy:** Use background tasks or subagents to run all three pipelines concurrently. If parallel execution is not available in the environment, run sequentially in any order. The structural independence means any pipeline can fail without blocking the others.

### Pipeline 2: Atomic Essay Creation

| Agent | Output |
|-------|--------|
| AE Planner | `2-atomic-essays/ae-plan.md` |
| AE Outliner | `2-atomic-essays/outlines/` (7 files) |
| AE Drafter | `2-atomic-essays/drafts/` (7 files, 3 versions each) |
| AE Quality Checker | `2-atomic-essays/quality-report.md` |

### Pipeline 3: Short-Form Content Creation

| Agent | Output |
|-------|--------|
| SF Planner | `4-short-form-posts/sf-plan.md` |
| SF Drafter | `4-short-form-posts/drafts/` (7 files), `5-carousels/drafts/` (2 files), `6-threads/drafts/` (2 files) |
| SF Quality Checker | `4-short-form-posts/quality-report.md`, updates `8-Workflows/framework-performance.md` |

### Pipeline 4: Video Clips Creation

| Agent | Output |
|-------|--------|
| VC Planner | `3-video-clips/vc-plan.md` |
| VC Drafter | `3-video-clips/drafts/` (5 files, 3 versions each) |
| VC Quality Checker | `3-video-clips/quality-report.md` |

### Git Commit 2: After All Derivative Pipelines Complete

Wait for all three pipelines to finish, then commit all derivative content together. This avoids concurrent git operations.

Execute these commands in sequence:
```bash
git add 3-Content-Production/2-Newsletters/[newsletter-folder]/2-atomic-essays/ --all
git add 3-Content-Production/2-Newsletters/[newsletter-folder]/3-video-clips/ --all
git add 3-Content-Production/2-Newsletters/[newsletter-folder]/4-short-form-posts/ --all
git add 3-Content-Production/2-Newsletters/[newsletter-folder]/5-carousels/ --all
git add 3-Content-Production/2-Newsletters/[newsletter-folder]/6-threads/ --all
git status
```
Verify: All derivative content files show as "new file" or "modified".

```bash
git commit -m "Add derivative content for: [Newsletter Title] ([Newsletter ID])"
```
Verify: Commit succeeds with a hash.

```bash
git push
```
Verify: Push succeeds with "branch -> branch" confirmation.

**On success (all three commands verified):**
- Derivative Pipelines > Git Commit: "Done" with timestamp
- Git History > Derivatives row: commit message and hash from `git log -1 --oneline`

**On failure (do NOT stop):**
- Derivative Pipelines > Git Commit: "Failed" with timestamp
- Git History > Derivatives row: "Failed: [error message]"
- Append alert to `8-Workflows/alerts.md`:
  ```
  | [next ID] | [timestamp] | Derivatives | Git Commit | Error | [error message] | [Newsletter ID] | No |
  ```

**If individual pipelines fail:** Record failures in `pipeline-status.md` and `8-Workflows/alerts.md`. Other pipelines continue. The git commit covers whatever derivative content was successfully produced.

## Requirements
- Topic should match an entry in `3-Content-Production/2-Newsletters/editorial-calendar-q1.md` for best results
- Or provide a clear, specific topic for ad-hoc newsletters

## Final Output Structure
```
3-Content-Production/2-Newsletters/NL0XX_[topic-slug]/
├── _references/
│   ├── sources/
│   └── eec-extracts.md
├── 1-articles/
│   ├── outline.md
│   ├── drafts/
│   │   └── draft-v1.md
│   └── final/
│       └── article-final.md
├── 2-atomic-essays/
│   ├── ae-plan.md
│   ├── outlines/ (7 files)
│   ├── drafts/ (7 files, 3 versions each)
│   ├── final/ (empty until human review)
│   └── quality-report.md
├── 3-video-clips/
│   ├── vc-plan.md
│   ├── drafts/ (5 files, 3 versions each)
│   ├── final/ (empty until human review)
│   └── quality-report.md
├── 4-short-form-posts/
│   ├── sf-plan.md
│   ├── drafts/ (7 files, 3 versions each)
│   ├── final/ (empty until human review)
│   └── quality-report.md
├── 5-carousels/
│   ├── drafts/ (2 files, 3 versions each)
│   └── final/ (empty until human review)
├── 6-threads/
│   ├── drafts/ (2 files, 3 versions each)
│   └── final/ (empty until human review)
├── 7-quality-reports/
│   ├── research-validation.md
│   └── qc-v1.md
├── 8-publish-now/
├── 9-published/
├── pipeline-status.md
└── research.md
```

## Handoff Points
The pipeline pauses for human review at four points:

### Pause 1: After Newsletter Quality Check
Review `7-quality-reports/qc-v1.md` before Reviser runs.
If significant issues, address before continuing.

### Pause 2: After AE Quality Check
Review `2-atomic-essays/quality-report.md` for essay recommendations.
Select and promote best versions to `2-atomic-essays/final/`.

### Pause 3: After SF Quality Check
Review `4-short-form-posts/quality-report.md` for post/carousel/thread recommendations.
Select and promote best versions to `4-short-form-posts/final/`, `5-carousels/final/`, `6-threads/final/`.

### Pause 4: After VC Quality Check
Review `3-video-clips/quality-report.md` for script recommendations.
Select and promote best versions to `3-video-clips/final/`.

## Estimated Duration
- Pipeline 1 (Newsletter): 10-15 minutes
- Pipelines 2-4 (Derivatives, parallel): 5-10 minutes
- Total: 15-25 minutes (parallel) or 30-45 minutes (sequential fallback)

## Content Output Summary

| Content Type | Purpose |
|--------------|---------|
| Website Article | Authority article published on website and delivered via email |
| Atomic Essays | Standalone 250-300 word pieces expanding single ideas from the article |
| Standard Posts | Short-form social posts driving attention to the article |
| Carousels | Visual slide sequences teaching one concept from the article |
| Threads | Multi-post sequences unpacking an argument from the article |
| Video Scripts | Camera-ready scripts (60-90 sec) delivering one idea from the article |

## Human Actions After Pipeline
1. Review `1-articles/final/article-final.md` (website article)
2. Review `2-atomic-essays/quality-report.md` → select best versions → copy to `2-atomic-essays/final/`
3. Review `4-short-form-posts/quality-report.md` → select best versions → copy to `4-short-form-posts/final/`, `5-carousels/final/`, `6-threads/final/`
4. Review `3-video-clips/quality-report.md` → select best scripts → copy to `3-video-clips/final/`
5. Publish website article to site
6. Send article to email list
7. Schedule 7 essays at 8-day intervals
8. Schedule short-form posts according to cascade cadence
9. Film video clips using selected scripts
10. Schedule video clips (Monday-Friday weekly)
11. Check `8-Workflows/alerts.md` for any failed Git operations
12. After publication, update `8-Workflows/framework-performance.md` with engagement metrics

## Error Handling

### Git Failures
Git operations are non-blocking. If `git add`, `git commit`, or `git push` fails:
1. The pipeline continues to the next step
2. The failure is recorded in `pipeline-status.md`
3. An alert is appended to `8-Workflows/alerts.md`
4. Human must address the Git failure manually after pipeline completes

### Common Git Failures
| Error | Likely Cause | Resolution |
|-------|--------------|------------|
| "nothing to commit" | Files already committed | Safe to ignore |
| "remote rejected" | Push permission or conflict | Manual push after resolving |
| "not a git repository" | Missing .git folder | Initialize repo or check path |
| "network timeout" | Connection issue | Retry push manually |

### Alerts Dashboard (Future)
The `alerts.md` file is designed to be monitored by a dashboard that will:
- Display active alerts in real-time
- Persist alerts until manually dismissed
- Track resolution history
