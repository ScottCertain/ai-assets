# Detect Patterns

Run cross-cycle pattern detection on accumulated evaluation reports. Identifies systematic trends in voice drift, strategic stagnation, format convergence, factual staleness, and reader calibration.

## Usage

**Analyze the last 4 cycles (default):**
```
/detect-patterns
```

**Specify a range:**
```
/detect-patterns NL001-NL004
/detect-patterns NL005-NL008
```

**Analyze all available cycles:**
```
/detect-patterns --all
```

**Autonomous mode:**
```bash
claude --dangerously-skip-permissions -p '/detect-patterns NL001-NL004'
```

## Flags

| Flag | Scope |
|------|-------|
| *(none)* | Last 4 cycles with evaluation reports |
| `NL0XX-NL0XX` | Specific range of newsletter IDs |
| `--all` | Every cycle with evaluation reports |

## Prerequisites

- At least 2 newsletter cycles must have evaluation reports in `4-Evaluation/reports/`
- `4-Evaluation/evaluation-framework.md` exists
- `4-Evaluation/voice-exemplars.md` exists
- `4-Evaluation/patterns/` directory exists

Pattern detection is most useful after 4+ cycles. Running it after 2-3 cycles is possible but the sample size limits confidence in trend identification.

## Process

### Step 1: Determine Scope

**If no argument:** Scan `4-Evaluation/reports/` for all summary evaluation files (`*-summary-eval.md`). Sort by newsletter ID. Take the last 4.

**If range specified:** Find all summary evaluation files matching the range.

**If `--all`:** Use every summary evaluation file in `4-Evaluation/reports/`.

If fewer than 2 evaluation reports exist: **Stop with message.** Display: "Pattern detection requires at least 2 evaluated cycles. Found [N]. Run `/evaluate-newsletter` on more cycles first."

### Step 2: Gather Data

Read all evaluation reports (both summary and per-piece) for the cycles in scope. Also read any existing pattern reports in `4-Evaluation/patterns/` for context on previously identified trends.

### Step 3: Run the Evaluation Agent in Pattern Detection Mode

Invoke `@evaluation-agent` in Mode 2 (pattern detection) with:
- The range of newsletter IDs
- All evaluation reports for those cycles

The agent analyzes five pattern categories:

1. **Voice Drift:** Score trends across cycles. Recurring flag types. Content types with consistently lower voice scores.
2. **Strategic Progression:** Which belief shifts have been served. Whether the arc is advancing or recycling.
3. **Format Convergence:** Whether derivatives are becoming interchangeable. Whether A/B/C version differentiation is weakening.
4. **Factual Freshness:** Repeated statistics and examples. Stale citations. Research diversity.
5. **Reader Calibration:** Whether audience specificity is holding or drifting toward generic advice.

### Step 4: Produce Pattern Report

The evaluation agent saves the report to:
`4-Evaluation/patterns/pattern-report-[date].md`

The report includes trend analysis for each category and spec revision recommendations mapped to specific Production Spec sections.

### Step 5: Display Results

After analysis completes, display:

1. **Cycles analyzed:** range and count
2. **Score trends:** direction of each dimension across the range (improving / stable / declining)
3. **Top patterns identified:** the 2-3 most significant cross-cycle trends
4. **Spec revision recommendations:** if any
5. **Path to pattern report**

## Output Example

```
Pattern detection complete: NL001 through NL004 (4 cycles)

Score Trends:
  Voice Fidelity:     Stable (92% PASS across cycles)
  Strategic Alignment: Declining (100% → 85% → 85% → 71%)
  Reader Service:     Stable (88% PASS)
  Factual Integrity:  Stable (96% PASS)
  Cascade Integrity:  Improving (75% → 79% → 83% → 88%)

Top Patterns:
  1. Strategic stagnation: 8 of 12 articles in NL002-NL004 serve
     Wake-Up shift. Identity and Gap phases underrepresented.
  2. Video scripts improving: Register mismatch flags dropped
     from 3 (NL001) to 0 (NL004) after format spec tightening.

Spec Revision Recommendations:
  - Section 4 (Editorial Arc): Add explicit shift targets per week.
    Current calendar maps topics to phases but doesn't specify
    which belief shift each article should advance.

Full report: 4-Evaluation/patterns/pattern-report-2026-03-15.md
```

## What This Command Does NOT Do

- It does not modify the Production Spec. It recommends revisions. The human decides whether and how to implement them.
- It does not re-evaluate individual pieces. It analyzes existing evaluation reports.
- It does not access the Production Spec, editorial calendar, or agent configs. The recommendations reference spec sections by name but the evaluation agent never reads them.

## Recommended Cadence

Run after every 4 newsletter cycles (approximately monthly). This provides enough data points to identify real trends while catching issues before they compound over a full quarter.

| After Cycle | Action |
|---|---|
| NL004 | First pattern detection. Baseline established. |
| NL008 | Second detection. Compare to baseline. Mid-quarter check. |
| NL013 | Third detection. End of Q1. Full quarter review. Inform Q2 spec updates. |

## Relationship to Spec Refinement

Pattern detection is Stage 2 of the evaluation pipeline. Its output feeds Stage 3 (spec refinement):

```
Per-Piece Evaluation → Pattern Detection → Spec Revision Recommendations → Human Review → Production Spec Update → Next Production Cycle
```

The evaluation framework stays fixed. The Production Spec evolves to meet it. Pattern detection is the mechanism that tells you WHERE the spec needs to evolve.
