# Batch Newsletters

Select newsletters from the editorial calendar by week number, NL ID, title, or range, then run the newsletter pipeline (article) for each.

## Usage

**By NL ID:**
```
/batch-newsletters NL001 NL003 NL007
```

**By NL ID range:**
```
/batch-newsletters NL001-NL007
```

**By week number:**
```
/batch-newsletters W1 W5 W10
```

**By week range:**
```
/batch-newsletters W1-W13
```

**By title (quoted):**
```
/batch-newsletters "Med Spa Instagram"
```

**Mixed selectors:**
```
/batch-newsletters NL001 W7-W13 "Trust Timeline"
```

**Autonomous mode:**
```bash
claude --dangerously-skip-permissions -p '/batch-newsletters W1-W13'
claude --dangerously-skip-permissions -p '/batch-newsletters NL001-NL007 --reset'
```

## Flags

| Flag | Description |
|------|-------------|
| `--dry-run` | Resolve selectors and show preview table. Do not add to queue or process. |
| `--reset` | Include newsletters that already have completed content. Regenerates from scratch. |
| `--queue-only` | Add items to queue as "Pending" but do not start processing. |
| `--limit N` or `-n N` | Process only the first N items from the resolved selection. |

## What This Does

1. Reads the editorial calendar at `3-Content-Production/2-Newsletters/editorial-calendar-q1.md`
2. Parses your selectors (NL IDs, week numbers, titles, ranges) into a concrete list
3. Shows a preview table of resolved items with their current status
4. Asks for confirmation (unless autonomous mode)
5. Appends confirmed items to `8-Workflows/content-queue.md`
6. Processes each item sequentially by calling `/write-newsletter "[Title]"`
7. Commits each newsletter to Git after it completes
8. Updates the queue after each item completes

**Key difference from `/content-cascade`:** This command runs Pipeline 1 only (article). It does NOT produce derivative content (atomic essays, short-form, video clips). Use `/content-cascade` when you need the full derivative output.

**Key difference from `/process-queue`:** This command selects from the editorial calendar, populates the queue, AND processes. `/process-queue` only processes existing queue items and calls `/content-cascade` (full derivatives).

> **Warning:** If you use `--queue-only` to add items to the queue and later run `/process-queue`, those items will be processed as full content cascades (with derivatives), not newsletter-only. To process newsletter-only, run `/batch-newsletters` again with the same selectors (it will pick up pending items).

## Process Steps

### Step 0: Read Editorial Calendar

Read `3-Content-Production/2-Newsletters/editorial-calendar-q1.md` and build a Week-to-Entry lookup.

The Q1 calendar uses a table format with Element/Detail rows for each week:

```
### Week N: [Title]

| Element | Detail |
|---------|--------|
| **Phase** | [phase name] |
| **Entry Type** | [Scene/Contrast/Declarative/Question/Kinetic] |
| **Core Argument** | [argument text] |
| **EEC Source** | [Day N reference] |
| **Target Keyword** | [keyword] |
| **Named Frameworks** | [framework names or ---] |
| **Key Points** | [bullet points] |
```

Extract: week number, title, phase, entry type, target keyword, named frameworks.

Build a reverse index: lowercase title substring -> week number (for quoted-title lookups).

### Step 1: Scan Existing Newsletters

Scan `3-Content-Production/2-Newsletters/` for all `NL*` folders. For each folder:
- Extract the NL ID from the folder name (e.g., `NL001` from `NL001_med-spa-instagram`)
- Check for existence of `1-articles/final/article-final.md`
- Record completion status: "complete" (article exists), "empty" (no final content)

Build an **NL-ID-to-Folder** map and a **Title-to-NL-ID** map from folder names.

### Step 2: Parse Selectors

Parse each argument into a normalized list of target items. Each resolved item has: {week_number, nl_id, title, source_selector}.

**Selector resolution:**

| Pattern | Example | How to resolve |
|---------|---------|----------------|
| `NLNNN` | `NL001` | Look up in NL-ID-to-Folder map. If found, use the existing folder's topic. If not found, treat the numeric portion as a week number and look up in the Week-to-Entry map (works for 1-13). |
| `NLNNN-NLNNN` | `NL001-NL007` | Expand to individual NL IDs (NL001, NL002, ..., NL007). Resolve each per the single-NL rule above. |
| `WN` or `Week N` | `W7` | Look up in Week-to-Entry map. Cross-reference existing folders to find NL ID if one exists. |
| `WN-WN` | `W1-W13` | Expand to individual weeks (W1, W2, ..., W13). Resolve each per the single-week rule. |
| `"quoted string"` | `"Med Spa"` | Case-insensitive substring search against all calendar titles. Must match exactly one title. If zero matches: error. If multiple matches: show all matches and ask user to be more specific. |

**Error cases:**
- Week number outside 1-13: Skip with warning "No calendar entry for Week N in Q1"
- NL ID with no folder and no calendar week mapping: Skip with warning "Cannot resolve NLNNN"
- Ambiguous title match: Show matches, ask user to refine

### Step 3: De-duplicate and Classify

Remove duplicates (same newsletter resolved from different selectors). For each unique item, classify:

| Classification | Condition | Default Action | With --reset |
|---------------|-----------|----------------|--------------|
| **New** | No NL folder exists | Will process | Will process |
| **Incomplete** | Folder exists but missing `1-articles/final/article-final.md` | Will process | Will process |
| **Complete** | `1-articles/final/article-final.md` exists | Will skip | Will process |
| **In Queue** | Already in `content-queue.md` as "Pending" or "In Progress" | Will skip | Will process |

### Step 4: Display Preview

Show the resolved selection as a table:

```
Resolved selection (7 items):

| # | Week | NL ID | Title                              | Phase      | Status     | Action       |
|---|------|-------|------------------------------------|------------|------------|--------------|
| 1 | W1   | NL001 | Why Your Med Spa's Instagram...    | Wake-Up    | New        | Will process |
| 2 | W2   | NL002 | The Physician Nobody Sees...       | Wake-Up    | New        | Will process |
| 3 | W3   | NL003 | Your Competitor Isn't Better...    | Identity   | Incomplete | Will process |
| 4 | W4   | NL004 | The Content Agency Audit...        | The Gap    | Complete   | Will skip    |
| 5 | W5   | NL005 | What AI Can and Can't Do...        | Broken Alt | New        | Will process |
| 6 | W6   | NL006 | The Trust Timeline...              | The System | New        | Will process |
| 7 | W7   | NL007 | Every Practice Has a Voice...      | Wake-Up    | New        | Will process |

Items to process: 6
Items to skip: 1 (already complete -- use --reset to include)
```

**If `--dry-run`:** Stop here. Output the preview and exit.

**If interactive mode:** Ask "Proceed with 6 items? (y/n)"

**If autonomous mode:** Proceed automatically.

### Step 5: Populate Queue

Read `8-Workflows/content-queue.md`. Find the highest existing ID number.

For each item classified as "Will process":
1. Check if the title already exists in the queue as "Pending" -- if so, skip adding (no duplicate entries)
2. Append a new row:

```
| [next ID] | [Newsletter Title] | Pending | --- | --- | --- | batch-newsletters |
```

Save the updated queue file.

**If `--queue-only`:** Stop here. Output: "Added N items to queue. Run `/batch-newsletters` with the same selectors to process, or edit the queue manually."

### Step 6: Process Queue Items

For each item to process (respecting `--limit` if set):

1. **Update queue status** to "In Progress" with timestamp (`YYYY-MM-DDTHH:MM`)
2. **Save queue file** (preserves state in case of interruption)
3. **Execute:** `/write-newsletter "[Title]"`
   - If the item has an existing NL folder, pass the NL ID (e.g., `NL001`) instead of the title
   - If the item is new (no folder), pass the calendar title
4. **On success:**
   - Update queue: Status = "Complete", Completed = timestamp, Duration = elapsed, Notes = NL ID
   - Save queue file
5. **On failure:**
   - Update queue: Status = "Failed", Completed = timestamp, Duration = elapsed, Notes = error message
   - Save queue file
   - Append alert to `8-Workflows/alerts.md`:
     ```
     | [next ID] | [timestamp] | Newsletter | batch-newsletters | Error | [error message] | [NL ID or title] | No |
     ```
   - **Continue to next item** (non-blocking)

### Step 7: Git Commit (After Each Newsletter)

After each successful `/write-newsletter` completion, commit that newsletter:

```bash
git add 3-Content-Production/2-Newsletters/[newsletter-folder]/ --all
git status
```
Verify: Newsletter files show as "new file" or "modified".

```bash
git commit -m "$(cat <<'EOF'
Add newsletter: [Newsletter Title] ([Newsletter ID])

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>
EOF
)"
```
Verify: Commit succeeds with a hash.

```bash
git push
```
Verify: Push succeeds.

**On git failure:** Log to `8-Workflows/alerts.md`, do NOT stop processing. Continue to next item.

**For reset mode:** Use commit message prefix "Regenerate newsletter:" instead of "Add newsletter:".

### Step 8: Final Summary

After all items are processed (or limit reached), output a summary:

```
Batch processing complete.

| # | NL ID | Title                         | Phase    | Status       | Duration |
|---|-------|-------------------------------|----------|--------------|----------|
| 1 | NL001 | Why Your Med Spa's Instagram..| Wake-Up  | Complete     | 12m      |
| 2 | NL002 | The Physician Nobody Sees...  | Wake-Up  | Complete     | 14m      |
| 3 | NL003 | Your Competitor Isn't Better..| Identity | Failed       | 3m       |
| 4 | NL005 | What AI Can and Can't Do...   | Broken A | Complete     | 11m      |

Processed: 4 items
Successful: 3
Failed: 1
Skipped: 1 (already complete)
Total duration: 40m

Check 8-Workflows/content-queue.md for details.
Failed items: Change status to "Pending" in queue and re-run, or use /write-newsletter directly.
```

## Error Handling

### Selector Resolution Errors

| Error | Cause | Behavior |
|-------|-------|----------|
| "No calendar entry for Week N in Q1" | Week number outside 1-13 | Skip that selector, warn in preview |
| "Multiple title matches for '[query]'" | Ambiguous quoted title | Show matches, ask user to refine |
| "No title match for '[query]'" | Quoted string not found in calendar | Skip that selector, warn in preview |
| "Cannot resolve NLNNN" | NL ID with no folder and no calendar mapping | Skip that selector, warn in preview |

### Processing Errors

| Error | Cause | Behavior |
|-------|-------|----------|
| `/write-newsletter` fails | Any pipeline failure | Mark "Failed" in queue, log to alerts, continue |
| Queue file unreadable | File missing or corrupt | Stop with error |
| Git commit fails | Git issue | Log to alerts, continue to next item |

### Recovery After Interruption

1. Queue file preserves state (saved after each status change)
2. Any "In Progress" item should be manually reviewed
3. Re-run `/batch-newsletters` with the same selectors -- completed items will be skipped, pending items will be processed
4. Or change "In Progress" back to "Pending" and re-run

## Estimated Duration

- Each newsletter (article): ~10-15 minutes
- Batch of 5: ~50-75 minutes
- Batch of 10: ~100-150 minutes

**Opus allocation note:** Each newsletter uses ~20% of a 4hr Opus window (vs ~44% for a full cascade). A batch of 5 newsletters fits within a single 4hr window.

## Tips

### Common Workflows

**Draft a month of newsletters:**
```
/batch-newsletters W1-W4
```

**Draft the full Q1 quarter:**
```
/batch-newsletters W1-W13 --dry-run
```
Review the preview, then run without `--dry-run`.

**Regenerate specific newsletters after methodology changes:**
```
/batch-newsletters NL001 NL003 NL005 --reset
```

**Queue items now, process later:**
```
/batch-newsletters W5-W8 --queue-only
```

**Process just one to test:**
```
/batch-newsletters W1 -n 1
```

### After Batch Completes

- Review each `1-articles/final/article-final.md`
- To add derivative content for specific newsletters, run `/content-cascade "NLXXX" --derivatives` on individual items
- Failed items can be retried by changing their queue status to "Pending" and re-running

### Combining With Other Commands

- `/batch-newsletters` for article only (fast, ~10-15 min each)
- `/content-cascade` for full output including derivatives (~30 min each)
- `/process-queue` for processing items already in the queue as full cascades
