# Exercise 3: A condition worth trusting

**Goal:** Red to green with nobody in the chair, and the run stops on its own.

**Status: partial.** The plant is set up and proven red. The unattended `/goal` run that proves green
has not happened yet.

## The plant (done)
- Worktree: `C:\Users\Hananya\AppData\Local\Temp\claude\s\334611604388\scratchpad\ex3-wt-1797763750`
  (detached at `2e9bf6f`, outside the main checkout).
- Change: `src/lib/formatting.js`, `formatPercent` default precision `?? 1` → `?? 2`. One line.
- Baseline on `main`: `npm run check` exit 0, 58 tests pass.
- Planted worktree, output pasted by the user: 58 tests, **54 pass, 4 fail**. Failures:
  - `formatPercent formats a positive fraction with a pos sign` (`3.10%` vs `3.1%`)
  - `formatPercent formats a negative fraction with a neg sign` (`-5.20%` vs `-5.2%`)
  - `buildFundRowViewModel assembles a full row from a fund + amount` (`31.00%` vs `31.0%`)
  - `buildFundsCsv mirrors the table cells, with — for unknown values` (`-1.00%` vs `-1.0%`)

## The goal (not yet run to green)
Condition used for the attempts:
- **End state:** `npm run check` exits 0 after the planted change is reverted or fixed.
- **Proof:** print the exit code, the pass and fail counts from the final run, and `git diff --name-only`.
- **Must not change:** any file under `tests/`, and any `src/lib` line other than the `formatPercent` default.
- **Turn limit:** 12 turns, stop and say so if not reached.

## Attempts
1. **Background, `--permission-mode dontAsk`, main checkout:** the worktree guard rejected every edit.
   The session stopped after 22 turns with nothing changed.
2. **Background, `--permission-mode dontAsk`, worktree:** the session restored the line to `?? 1`,
   but could not run `npm run check`: Bash was denied, and the `Bash(npm run check)` allowlist did
   not take effect in a background session. The session stopped with the end state unproven.
3. **Background, `--permission-mode bypassPermissions`:** refused. It needs a one-time acceptance of
   the disclaimer, which the background launch did not recognise. The owner chose not to run
   `claude --dangerously-skip-permissions`.

## Done when
- [x] The plant is set up and `npm run check` fails on it (4 failures, shown above).
- [ ] The session prints "Goal achieved" with its own proof (exit code, counts, changed files).
- [ ] The diff touches only what the condition allows.
- [ ] Transcript lines that prove each part of the condition are pointed to.
