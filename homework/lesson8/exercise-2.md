# Exercise 2: Three reviewers, one argument

**Goal:** A team produces an answer no single reviewer would have, because they had to convince each other.

**Status: done, with a cost not measured.** Three read-only teammates debated the horizon weights. Nothing was edited.

## Setup
- Question: are the horizon weights `LONG_HORIZON_WEIGHTS` (1y 0.25, 3y 0.35, 5y 0.40) and `MIN_WEIGHT` (0.03) in `scripts/fetch_data.py` justified, or should they change? `AGENTS.md` lists them as unvalidated.
- Agent file: `.claude/agents/horizon-debater.md`. Tools are `Read`, `Grep`, `Glob`, so "edit nothing" is a fact. Model `haiku`, `maxTurns` 20. Commit `765f5f7`, made before the run.
- Check before the run: `npm run check` passed, 61 tests.
- Branch: none. The repo rule is to work on `main`.

## The team
Three teammates, one per position, named in the spawn prompt:
- `debater-keep`: keep 25/35/40 and `MIN_WEIGHT` 0.03.
- `debater-equal`: equal thirds.
- `debater-recent`: give 1y the most weight, and drop or justify `MIN_WEIGHT`.

Each one messaged the other two before it reported. The lead wrote the verdict.

## What the debate settled
- Nothing shows that any weighting is better. No debater had data.
- The 25/35/40 split and `MIN_WEIGHT` are unvalidated (`AGENTS.md`, `brief.md:12`).
- Equal thirds are not neutral: they raise 1y from 0.25 to 0.333 and lower 5y from 0.40 to 0.333. `debater-equal` withdrew its "neutral default" claim.
- A 1y-heavy split cuts against the repo's own reason for the weights (longer windows are less noisy). `debater-recent` withdrew its claim that 1y is more informative.
- `MIN_WEIGHT` is a documented rule (`fetch-script.md:13`). Dropping it breaks `tests/test_fetch_data.py:510`.
- A real inconsistency: funds without a 5y window are renormalised, so their 1y share is about 0.42, not 0.25 (`fetch_data.py:242-245`, `:262-265`). All three debaters agreed.

## Verdict
No change to the weights. The next step is a backtest against the equal-weight baseline, which `brief.md:12` already plans. The renormalisation inconsistency is worth fixing separately.

## Cost
Not measured. The teammates' run output did not include token counts or cost.

## Done when
- [x] A message went teammate to teammate, not through the lead.
- [x] The lead's verdict cites file and line, and says which positions fell and to whom.
- [x] `git status --short` prints nothing afterwards.
