# Exercise 1: A headless answer a script can act on

**Goal:** Claude becomes a step in a script, and the script, not a person, reads the answer.

## What was built
`scripts/headless-findings.mjs` runs a read-only `claude -p` audit of this repo against `AGENTS.md`.

- **Schema:** `--json-schema` requires an object `{ findings: [{ file, line, rule, message }] }`.
  The script reads `structured_output.findings`. It never searches the prose in `result`.
- **Exit codes:** `0` clean, `1` at least one finding (each printed as `file:line [rule] message`),
  `2` the run was cut short or failed.
- **Rails:** read-only tools (`Read,Grep,Glob`), `--permission-mode dontAsk`, `--max-turns 15`,
  `--max-budget-usd 1.0`, `--output-format json`.
- **Cut short is not clean:** `interpret()` treats any envelope without `structured_output` as
  incomplete. It reports `subtype` (for example `error_max_turns`) or `terminal_reason`, and exits 2.

## What was checked
- `interpret()` on constructed envelopes: findings → `findings`; empty array → `clean`;
  `error_max_turns` → `incomplete`; `api_error` → `incomplete`; prose-only → `incomplete`.
  All five behaved as described above.
- `node --check` passes on the script.

## Live runs
- **Login:** the headless login had expired. `claude auth login` fixed it.
- **This repo, budget $3:** exit `1` with one real finding: `package.json:15` declares runtime
  `dependencies` (`@modelcontextprotocol/sdk`, `zod`), which `AGENTS.md` forbids. The output line is
  `file:line [rule] message`, as the exercise asks. The repo is therefore not a clean tree.
- **Budget $1 on this repo:** exit `2`, `error_max_budget_usd`. The cut-short path works live.
- **Clean scratch repo (one compliant `AGENTS.md` and one file), budget $1 and $3:** exit `2`,
  `error_max_budget_usd` both times. It was never reported clean, so the clean-tree check is not
  passed. The cost per run is higher than the tiny repo suggests. The cause is not yet known.

- **Clean scratch repo, budget $5, one direct run:** `error_max_budget_usd` after 8 turns, cost
  `$11.89`, no structured output. The cap overshot by about 2.4x. Input was almost all cache reads
  (3.8M tokens), so each turn re-reads a very large context. The cause is the global Claude setup
  that every headless run loads, not the repo. Running more budget is not a fix.

## Not done yet
- **Clean-tree exit 0.** Needs a run that completes within budget. Open question: why a tiny repo
  hits $3. The likely cause is the global Claude config loaded into every headless run.
- **Planted violation.** The repo's own finding already shows non-zero exit with file and line. A
  deliberate plant in a clean copy would be a stricter check, and it is still to do.
- **Turn-limit cut short.** Budget cut-short is confirmed live. The max-turns `subtype` is not yet observed.

## Done when
- [ ] On a clean tree the script exits 0. Blocked: runs hit the budget before completing.
- [x] With a violation it exits non-zero and prints file and line (`package.json:15`).
- [x] The script reads the validated object and never searches the prose.
- [x] With the budget too low it reports the run was cut short (`error_max_budget_usd`, exit 2).
- [ ] With the turn limit too low it reports cut short. Not yet run live.
