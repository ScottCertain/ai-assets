# Process Queue

Process pending items in the content cascade queue sequentially.

## Usage

**Interactive mode (recommended for monitoring):**
```bash
claude --dangerously-skip-permissions
```
Then run:
```
/process-queue
```

**Process only the first N items:**
```
/process-queue --limit 3
/process-queue -n 2
```

**Reset mode (regenerate all pending items):**
```
/process-queue --reset
```

**Combined flags:**
```
/process-queue --reset --limit 5
/process-queue --reset -n 1
```

**Fully autonomous mode:**
```bash
claude --dangerously-skip-permissions -p '/process-queue'
claude --dangerously-skip-permissions -p '/process-queue -n 3'
```

**Autonomous reset mode (regenerate from scratch):**
```bash
claude --dangerously-skip-permissions -p '/process-queue --reset'
claude --dangerously-skip-permissions -p '/process-queue --reset -n 2'
```

## Flags

| Flag | Description |
|------|-------------|
| `--limit N` or `-n N` | Process only the first N pending items. Default: all pending items. |
| `--reset` | Pass `--reset` to each `/content-cascade` call, clearing and regenerating existing content |

## What This Does

1. Reads `8-Workflows/content-queue.md`
2. Parses the `--limit` flag (if provided) to determine max items to process
3. Finds the first row with status "Pending"
4. Updates status to "In Progress" with timestamp
5. Executes `/content-cascade` for that newsletter title
6. On completion: Updates status to "Complete" with timestamp and duration
7. On failure: Updates status to "Failed" with error in Notes
8. Increments processed count
9. Repeats for next "Pending" item until:
   - No "Pending" items remain, OR
   - Processed count reaches the limit (if `--limit` was specified)

## Process Steps

### Step 1: Read Queue File
Read `8-Workflows/content-queue.md` and parse the Active Queue table.

### Step 2: Find Next Pending Task
Scan the table for the first row where Status = "Pending".

If no pending tasks found:
- Output: "Queue empty. No pending tasks to process."
- Stop processing.

### Step 3: Update Status to In Progress
For the pending task found:
- Set Status = "In Progress"
- Set Started = current timestamp (ISO 8601 format: `YYYY-MM-DDTHH:MM`)
- Save the file

### Step 4: Execute Content Cascade
Run the content cascade for the newsletter title:

```
/content-cascade "[Newsletter Title from queue]"
```

**With --reset flag:**
```
/content-cascade "[Newsletter Title from queue]" --reset
```

When `--reset` is passed to `/process-queue`, it is forwarded to each `/content-cascade` call. This clears existing content and regenerates from scratch.

**Important:** The title in the queue should match exactly what you'd pass to `/content-cascade`, including quotes if the title contains special characters.

### Step 5: Update Status on Completion

**On Success:**
- Set Status = "Complete"
- Set Completed = current timestamp
- Set Duration = elapsed time (e.g., "32m" or "1h 5m")
- Set Notes = Newsletter ID created (e.g., "NL008")

**On Failure:**
- Set Status = "Failed"
- Set Completed = current timestamp
- Set Duration = elapsed time
- Set Notes = Brief error description

Save the file after updating.

### Step 6: Loop to Next Task
Return to Step 2 and find the next pending task.

Continue until:
- No pending tasks remain, OR
- The limit has been reached (if `--limit N` was specified)

**Limit Tracking:**
- Keep a counter of processed items (successful + failed)
- Before processing each task, check: `processed_count < limit`
- If limit reached, stop and report in summary

### Step 7: Final Summary
After processing stops (queue empty or limit reached), output a summary:

**If queue is empty:**
```
Queue processing complete.

Processed: [N] items
Successful: [N]
Failed: [N]
Total duration: [X hours Y minutes]

Check 8-Workflows/content-queue.md for details.
```

**If limit was reached:**
```
Queue processing paused (limit reached).

Processed: [N] of [limit] items
Successful: [N]
Failed: [N]
Remaining pending: [N]
Total duration: [X hours Y minutes]

Run /process-queue again to continue with remaining items.
Check 8-Workflows/content-queue.md for details.
```

## Error Handling

### Individual Task Failure
If a content cascade fails:
1. Mark that task as "Failed" with error in Notes
2. **Continue to the next pending task** (do not stop the queue)
3. Log the failure to `8-Workflows/alerts.md`

### Queue File Parse Error
If the queue file cannot be read or parsed:
1. Output error message
2. Stop processing
3. Do not attempt to continue

### Recovery After Interruption
If the queue process is interrupted (crash, timeout, manual stop):
1. The queue file preserves state
2. Any "In Progress" task should be manually reviewed
3. Re-run `/process-queue` to continue from next "Pending" item
4. Optionally reset the "In Progress" item to "Pending" to retry it

## Queue File Format

The queue file must contain a markdown table with these columns:

| Column | Required | Description |
|--------|----------|-------------|
| ID | Yes | Sequential number for reference |
| Newsletter Title | Yes | Exact title to pass to content-cascade |
| Status | Yes | Pending, In Progress, Complete, Failed, Skipped |
| Started | Yes | Timestamp when processing began |
| Completed | Yes | Timestamp when processing finished |
| Duration | Yes | Elapsed time |
| Notes | Yes | Newsletter ID or error message |

## Example Queue Progression

**Before processing:**
```
| ID | Newsletter Title | Status | Started | Completed | Duration | Notes |
|----|------------------|--------|---------|-----------|----------|-------|
| 1 | "Week 8: The Compound Effect" | Pending | — | — | — | — |
| 2 | "Week 9: Distribution First" | Pending | — | — | — | — |
| 3 | "Week 10: The Authority Gap" | Pending | — | — | — | — |
```

**During processing (task 1 complete, task 2 in progress):**
```
| ID | Newsletter Title | Status | Started | Completed | Duration | Notes |
|----|------------------|--------|---------|-----------|----------|-------|
| 1 | "Week 8: The Compound Effect" | Complete | 2026-01-23T10:00 | 2026-01-23T10:32 | 32m | NL008 |
| 2 | "Week 9: Distribution First" | In Progress | 2026-01-23T10:32 | — | — | — |
| 3 | "Week 10: The Authority Gap" | Pending | — | — | — | — |
```

**After processing complete:**
```
| ID | Newsletter Title | Status | Started | Completed | Duration | Notes |
|----|------------------|--------|---------|-----------|----------|-------|
| 1 | "Week 8: The Compound Effect" | Complete | 2026-01-23T10:00 | 2026-01-23T10:32 | 32m | NL008 |
| 2 | "Week 9: Distribution First" | Complete | 2026-01-23T10:32 | 2026-01-23T11:05 | 33m | NL009 |
| 3 | "Week 10: The Authority Gap" | Complete | 2026-01-23T11:05 | 2026-01-23T11:38 | 33m | NL010 |
```

## Tips

### Batch Processing
- Add all newsletters for a content cycle at once
- Run overnight for large batches
- Review all outputs the next morning
- Use `--limit` to process in smaller chunks: `/process-queue -n 5`

### Monitoring Progress
- Use interactive mode to watch in real-time
- Check the queue file periodically for status updates
- The queue file is saved after each status change

### Managing the Queue
- To skip an item: Manually change status to "Skipped"
- To retry a failed item: Change status back to "Pending"
- To add items mid-process: Just add new rows with "Pending" status
- To stop processing: Ctrl+C (current task will be marked incomplete)
- To regenerate existing content: Use `--reset` flag

### Limit Flag Use Cases
- **Testing:** Process just one item to verify pipeline works: `/process-queue -n 1`
- **Incremental processing:** Process a few at a time: `/process-queue -n 3`
- **Time constraints:** Process only what you have time for
- **Quality review:** Process one, review, then continue with rest
- **Resource management:** Avoid long-running sessions

### Reset Mode Use Cases
- **New methodology applied:** Regenerate content with updated agent instructions (e.g., brief-driven workflow)
- **Quality issues:** Start fresh when drafts need complete rework
- **Template changes:** Propagate new formats across all content
- **Batch regeneration:** Add multiple newsletter IDs to queue with "Pending" status, run with `--reset`

**Example: Regenerate multiple newsletters:**
1. Add to queue:
   ```
   | 1 | NL001 | Pending | — | — | — | Reset for brief-driven |
   | 2 | NL002 | Pending | — | — | — | Reset for brief-driven |
   ```
2. Run: `/process-queue --reset`

### Newsletter-Only Alternative
If you only need articles (no derivative content), use `/batch-newsletters` instead. It selects from the editorial calendar by week, NL ID, or title and runs `/write-newsletter` (~10-15 min each vs ~30 min for a full cascade).

### Estimated Time
- Each content cascade: ~30 minutes
- Queue of 5 newsletters: ~2.5 hours
- Queue of 10 newsletters: ~5 hours
- With `--limit 3`: ~1.5 hours (regardless of queue size)
