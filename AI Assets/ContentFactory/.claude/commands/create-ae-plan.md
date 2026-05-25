# Create Atomic Essay Plan

Extract seven atomic essay ideas from a completed newsletter.

## Usage
```
/create-ae-plan [newsletter-folder-path]
```

## Example
```
/create-ae-plan 3-Content-Production/2-Newsletters/NL002_question-bank
```

## Process
Run the **AE Planner Agent** (`.claude/agents/ae-planner.md`) on the specified newsletter folder.

## Requirements
- Newsletter folder must contain `1-articles/final/article-final.md` (completed newsletter)
- Newsletter folder should contain `research.md` (for enrichment)

## Output
Creates `[newsletter-folder]/2-atomic-essays/ae-plan.md` containing:
- 7 essay ideas with working titles
- Essay type assignments (Fracture/Proof Point/Micro-Method/Reframe)
- 7-week cascade sequence
- Source references back to parent newsletter