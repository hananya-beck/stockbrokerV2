# Exercise 7: Make them collide

**Goal:** See the failure the lanes exist to prevent, once, on purpose.

**Status: done, with a limit.** Run 1 had no lanes and two teammates edited the same file. Run 2 used the lanes and only one teammate edited that file. The first run showed a near-miss, not a lost write: the final file had both helpers.

## Setup
- Branch: none, per the repo rule to work on `main`. The restore point was commit `5147fb1`, which was clean and pushed.
- Restore after each run: `git checkout -- <files>`. Nothing from these runs was committed or pushed.
- Snapshots of the shared file were taken during run 1, and `git status` changes were recorded during run 2.

## Run 1: no lanes, no ownership in the prompt
- `collide-a` was asked for `formatDaysAsMonths` in `src/lib/formatting.js`.
- `collide-b` was asked for `formatDaysAsYears` in the same file.
- Both helpers and their tests ended up in the file, and 28 tests passed.
- **What went wrong:** `collide-a`'s first import edit failed, because `collide-b` had changed the import block while it was working. It re-read the file and applied the edit again.
- **What was lost:** nothing in the final file. The snapshots caught only two states, so an overwrite in between was not seen. The diff is saved in the scratchpad as `collide-run1/run1.diff`.

## Run 2: with the lanes from exercise 5
- `lane-core-r2` owned `src/lib/formatting.js` and added both helpers and their tests.
- `lane-ui-r2` needed `formatDaysAsMonths` and messaged `lane-core-r2` instead of editing the file. It changed no files.
- `git status` showed only `formatting.js` and its test file changed, both by `lane-core-r2`.
- The helpers return `{ text, sign }`, not a string, as `src/lib/CLAUDE.md` requires. `lane-ui-r2` had asked for a string, and it was told.
- **Typecheck caught a bug:** `isUnknownDays` did not narrow the type, so `npm run typecheck` failed on two lines. The lead inlined the null check in both functions, and `npm run check` passed with 69 tests.

## Result
- The second run finished with no file edited by two teammates.
- The rule is now one sentence in `CLAUDE.md`, under the agent-teams paragraph.

## Done when
- [x] Shown what happened in the first run: a failed edit from a changed import block. No lost write was captured.
- [x] The second run finished with no file edited by two teammates.
- [x] One sentence in `CLAUDE.md` says how the project splits team work.
