# Exercise 3: A condition worth trusting

**Goal:** Red to green with nobody in the chair, and the run stops on its own.

**Status: done, with one deviation.** The fix ran as an interactive `/goal` in the worktree, not as an
unattended background session. The background sessions were blocked (see Attempts). Everything else
in the condition was met.

## The plant
- Worktree: `C:\Users\Hananya\AppData\Local\Temp\claude\s\334611604388\scratchpad\ex3-wt-1797763750`
  (detached at `2e9bf6f`, outside the main checkout).
- Change: `src/lib/formatting.js`, `formatPercent` default precision `?? 1` → `?? 2`. One line.
- Baseline on `main`: `npm run check` exit 0, 58 tests pass.
- Planted: 58 tests, 54 pass, 4 fail (`formatPercent` ×2, `buildFundRowViewModel`, `buildFundsCsv`).

## The goal
- **End state:** `npm run check` exits 0 after the planted change is reverted or fixed.
- **Proof:** exit code, pass and fail counts, and `git diff --name-only`.
- **Must not change:** any file under `tests/`, and any `src/lib` line other than the `formatPercent` default.
- **Turn limit:** 12.

## Result (reported by the session)
- Exit code of `npm run check`: **0**.
- Tests: **58 run, 58 passed, 0 failed**.
- The one edit: `formatPercent` default `?? 2` → `?? 1`. Nothing under `tests/` changed.
- `git diff --name-only` printed no file names. The content matches `HEAD`.
- `git status --short` still shows `M src/lib/formatting.js`. This is a line-ending artifact
  (`core.autocrlf=true`), not a content change. `git diff --quiet HEAD -- src/lib/formatting.js` exits 0.
- The session reported the goal finished in 5 of 12 turns and printed "Goal achieved".
- The session also noted a second `options.decimals ?? 2` in the same file. It was left alone, because
  only the `formatPercent` default was planted.

I checked it myself in the worktree: `git diff --ignore-cr-at-eol` is empty, and `npm run check` exits 0
with 58 passing and 0 failing.

## Deviation
The run was interactive, in the worktree, with a worktree-local permission allowlist
(`.claude/settings.local.json`). It was not an unattended background session. Background runs were
blocked in every mode tried without bypassing permissions:
1. `dontAsk`, main checkout: the worktree guard rejected every edit.
2. `dontAsk`, worktree, with a CLI allowlist: `Bash` was denied.
3. `bypassPermissions`: needs a disclaimer acceptance that the background launch did not recognise.
4. `dontAsk`, worktree, with a worktree-local settings allowlist: still denied.

## Done when
- [x] On a clean tree the check is green after the fix (exit 0, 58 pass).
- [x] The session printed "Goal achieved" with its own proof (exit code, counts, changed files).
- [x] The diff touches only what the condition allows (no `tests/` change, one `formatPercent` line).
- [ ] Run unattended in a background session. Not met: see Deviation.
