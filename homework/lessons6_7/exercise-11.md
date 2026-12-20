# Exercise 11: The right tool, with its price

**Goal:** Pick the simplest tool that fits, and know what the others cost.

**Status: done.** The four-row table is in `CLAUDE.md`. One workflow task (exercise 9) was redone with a lighter tool.

## The table
The table is in `CLAUDE.md` under "Choosing a run shape, with measured cost". Each row has a number from this repo:
- Headless script: one audit measured today at $0.030 and 2 turns, with a $1.00 cap.
- Goal: exercise 5, one turn, about 1.3k tokens, achieved.
- Loop: the exercise 8 session had 290 assistant turns and about 37.6M cache-read tokens. This includes goal work in the
  same session, so it is a session total, not a per-tick figure.
- Workflow: exercise 9, 5 agents, 520,923 tokens, 12.7 s. Exercise 10, 8–12 agents, 0.83–1.24M tokens.

## The measurements
- **Headless audit, measured today:** `claude -p` on `package.json` against AGENTS.md, with the minimal settings from
  exercise 1. Result: `cost 0.0299176 USD`, 2 turns, `FAIL` (the runtime dependencies). Input was about 19k tokens with
  cache, output 270 tokens. The script `scripts/headless-findings.mjs` does not print its cost, so this number comes
  from a separate `claude -p` run with the same flags.
- **Loop transcript:** the `ex8-loop` transcript (`ae5c22a2`) was summed from its `usage` fields. 290 assistant turns,
  37,571,094 cache-read tokens, 183,006 cache-creation tokens, 74,028 output tokens. The number of tick turns was not
  separated from goal turns.

## Redo: the colour check, workflow to one Grep call
- **Heavier:** exercise 9's workflow, 5 agents, 520,923 subagent tokens, 12.7 s.
- **Lighter:** one `Grep` call for hex, `rgb(` and `hsl(` in `index.html` and `src/**/*.js`. 0 subagent tokens, one tool call,
  no matches. The duration was not timed; the call returned immediately.
- **Why the grep result differs:** it does not catch named colours or keywords such as `transparent`. The workflow
  flagged `transparent` (exercise 9) and the skeptic judged it later (exercise 10). For a hex-only check, the grep is
  enough; for "is this a colour value", the workflow's judgement was needed.

## Done when
- [x] The table has four rows, each with a measured number from this repo, not from a slide.
- [x] One task (the colour check) was redone with a lighter tool, and both costs are in the commit message.
- [x] A teammate can pick a tool from the table: each row says when not to use it.
