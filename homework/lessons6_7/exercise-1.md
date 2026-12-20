# Exercise 1: A headless answer a script can act on

**Goal:** Claude becomes a step in a script, and the script, not a person, reads the answer.

## What was built
`scripts/headless-findings.mjs` runs a read-only `claude -p` audit of this repo against `AGENTS.md`.

- **Schema:** `--json-schema` requires an object `{ findings: [{ file, line, rule, message }] }`.
  The script reads `structured_output.findings`. It never searches the prose in `result`.
- **Exit codes:** `0` clean, `1` at least one finding (each printed as `file:line [rule] message`),
  `2` the run was cut short or failed.
- **Rails:** read-only tools (`Read,Grep,Glob`), `--permission-mode dontAsk`, `--max-turns 15`,
  `--max-budget-usd 1.0` by default.
- **Minimal settings:** `--setting-sources project,local`, `--disable-slash-commands`,
  `--strict-mcp-config` with an empty MCP config. Without these, the global Claude setup loaded into
  every headless run made a single tiny audit cost $11.89 (cache reads near 1.9M tokens per turn).
- **Cut short is not clean:** any envelope without `structured_output` is incomplete. It reports
  `subtype` or `terminal_reason`, and exits 2.

## Live results
- **Clean scratch repo** (one compliant `AGENTS.md` and one file): `headless-findings: clean`, exit `0`.
- **Same repo with a planted violation** (`localStorage.setItem` with a rule forbidding browser
  storage): exit `1`, printed as `planted.js:3 [rule] …`.
- **This repo:** exit `1` with a real finding, `package.json:15`, which declares runtime
  `dependencies` that `AGENTS.md` forbids.
- **Budget too low:** exit `2` with `error_max_budget_usd`. **Turn limit too low** (`--max-turns 1`): exit `2` with `error_max_turns`. Both cut-short paths work live.

## Earlier runs and what they showed
- The first run failed on an expired headless login. `claude auth login` fixed it.
- Runs with the global setup loaded were too expensive to finish (`$1`, `$3`, `$5` caps all cut short,
  the last one at $11.89). Excluding the global setup fixed this.
- A planted violation only counts if the rule exists. The first plant failed because the scratch
  `AGENTS.md` had no storage rule, and the script correctly reported clean.

## Done when
- [x] On a clean tree the script exits 0.
- [x] With a planted violation it exits non-zero and prints file and line.
- [x] The script reads the validated object and never searches the prose.
- [x] With the budget too low it reports the run was cut short (`error_max_budget_usd`, exit 2).
- [x] With the turn limit too low it reports cut short (`--max-turns 1` gave `error_max_turns`, exit 2).
