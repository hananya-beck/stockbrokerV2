# Exercise 8: The loop reports, the goal fixes

**Goal:** Monitor with one, complete with the other, and know where the hand-off is.

**Status: done, with caveats.** The loop reported red, a goal fixed the check in the same session, and the next
tick reported green. The fix was not done in one clean pass: an earlier manual revert and a refused revert came first.

## Setup
- Worktree: `C:\Users\Hananya\AppData\Local\Temp\claude\s\334611604388\scratchpad\ex8-wt-1797772194`
  (detached at `09603be`, plus a commit `1516d7e` that makes the loop also run `npm run check`).
- Loop: `/loop 1m` in background session `ex8-loop` (`ae5c22a2`), auto mode, reading `.claude/loop.md`.

## The break and the report
- Break: `src/lib/formatting.js`, `formatPercent` default `?? 1` → `?? 2`. One line.
- Red tick: `check: exit 1, 57 pass, 4 fail`.

## The hand-off
- A `/goal` message sent through the session messaging tool was not delivered, and no trace of it appeared in the
  loop session. The goal was then typed in the attached session by hand.
- The first goal attempt was stopped after the turn limit. Auto mode refused a `git checkout -- src/lib/formatting.js`
  as destructive, so the user ran the revert from the terminal. The loop then showed green.
- The break was re-applied, the loop showed red again, and the goal was typed again in the same session.
- The goal session reported `Goal achieved` with exit 0, 61 pass, 0 fail, and an empty `git diff --name-only`.
- The next tick reported `check: exit 0, 61 pass, 0 fail`.

## Checked independently
- In the worktree, `git status` is clean. `git diff --ignore-cr-at-eol` is empty, and `npm run check` exits 0 with 61 passing.

## Cleanup
- Stopped session `ae5c22a2` after the check. Its one-minute scheduled job (`66e06b1b`) was session-only, so it ended with
  the session. No further tick lines appeared afterwards.

## Not explained
- The goal session said the planted `?? 2` line "came back" after the earlier reverts, and that it did not find what
  re-applied it. I did not find a cause: the file was clean when I checked afterwards. Treat this as unexplained.

## Done when
- [x] The loop reported red after the break.
- [x] A goal was achieved in the same session that the loop watches.
- [x] The next tick reported green.
- [ ] The hand-off happened without a manual revert. Not met: the first revert was done by hand, and the goal could not revert the file under auto mode.
