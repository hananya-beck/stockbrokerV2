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

## Not done yet (blocked)
- **Live run.** A probe call (`claude -p` with `--json-schema`) failed before reaching the model with
  "Failed to authenticate: this login reached its time limit and cannot be renewed".
  Fix: run `claude auth login`, or `claude setup-token` and set `CLAUDE_CODE_OAUTH_TOKEN`, then rerun.
- **Clean-tree run should exit 0.** Not verified until the live run works.
- **Planted violation should exit non-zero and print file and line.** Not verified.
- **Turn limit set too low reports "cut short".** Not verified live. The `interpret()` case covers the
  parsing, but the real `subtype` value for a max-turns stop has not been observed.

## Done when
- [ ] On a clean tree the script exits 0.
- [ ] With a planted violation it exits non-zero and prints file and line.
- [x] The script reads the validated object and never searches the prose.
- [ ] With the turn limit set too low it reports the run was cut short (parser verified, live run not yet).
