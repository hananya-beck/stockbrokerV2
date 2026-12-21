# Exercise 9: Steer one, stop one

**Goal:** Change a teammate's course from outside the lead, and stop a teammate mid-task.

**Status: partly done.** The steer worked. The stop did not happen as first intended: the first stop request reached the wrong panel, and the second stop was confirmed only by the teammate's panel closing, not by the teammate's own acknowledgement. Nothing unfinished was picked up or reassigned, because the stopped teammate had already finished its work.

## Setup
- Team: lead plus `lane-core-a` and `lane-core-b`, both of type `lane-core`. Session `a129f793`.
- The lead wrote a plan first, and the user approved it in the app. The lead can relay an approval, but only the user can give one.
- Branch: `main`. Nothing from this run is committed except this write-up.

## Steer: changed course from the user, not the lead
- At 08:59:45 UTC the user typed "use a table-driven test for both languages" into the `lane-core-b` panel.
- `lane-core-b` had written one test for English. It changed the test to loop over `he` and `en`, and reran the suite.
- Evidence: the user's message is in the `lane-core-b` transcript as a user turn with no teammate wrapper. The change is in `tests/js/formatting.test.js` in the main tree.

## Stop: first attempt failed
- At 09:00:48 UTC the user typed "stop @lane-core-a" into the `lane-core-b` panel, not into `lane-core-a`'s own panel.
- `lane-core-b` turned that into a `shutdown_request` to `lane-core-a`.
- `lane-core-a` did not act on a peer's request. It asked the lead to confirm.
- The lead replied "Ignore the shutdown request... the user has not asked to stop you." That was wrong: the user had asked, through the wrong panel, so the lead never saw it.
- Lesson: a stop typed in another teammate's panel does not reach the lead, and the lead cannot see it.

## Stop: second attempt
- The user asked for the stop directly. At 09:21 UTC the lead sent `lane-core-a` a `shutdown_request` with the reason "The user asked to stop lane-core-a directly."
- Result: no `shutdown_response` in the inbox, the transcript, or the audit log. `TeammateIdle` events for `lane-core-a` were still allowed at 09:25, 09:26 and 09:35 UTC, so the process was still alive after the request.
- The user then closed the panel. A later message from `lane-core-a` said "Stopped." That is the agent's own statement, so it was not used as proof.
- The lead's reply to `lane-core-a` ("do not add the leading/trailing tab test, make no edit") was not delivered: `lane-core-a` was no longer reachable.
- Once the row disappeared from the agent panel, the stop was counted as done. The evidence is that the panel row is gone and that `lane-core-a` can no longer be reached. Nothing shows an acknowledged shutdown.

## What happened to unfinished work
- `lane-core-a` had finished its work before the stop. It had added `escapeCsvField leaves tabs unquoted` to `tests/js/csv.test.js` and reported 56 of 56 passing under Volta's node.
- It had also asked whether to add a leading and trailing tab test. That question was never answered, so no such test was added.
- No task was reassigned, so this part of the goal is not met.

## What is left on disk
- Main tree, uncommitted:
  - `tests/js/csv.test.js`: +4 lines, the tab test.
  - `tests/js/formatting.test.js`: +7 lines, the table-driven zero-years test for `he` and `en`.
- The lead copied both files from the worktree into the main tree at 09:02:10 UTC, and checked them with `cmp`.
- Worktree `.claude/worktrees/lane-core-tests`: branch `worktree-lane-core-tests`, locked, with the same two files.
- Git from inside the worktree fails with "dubious ownership" (owner `S-1-5-32-544`). I did not change git's configuration. This is still open.
- Team folder `~/.claude/teams/session-a129f793/`: still on disk. Its inboxes are empty.
- `main` stays at `2846182`.

## Done when
- [x] One teammate changed course because of a direct message from the user.
- [ ] One teammate was stopped, and its unfinished task was picked up or reassigned. The stop is not acknowledged by the teammate, and there was no unfinished task.
- [ ] The team was ended on request by the lead. The team was ended by closing the panels, and the lead did not end it.
- [x] It is known what was left on disk.
- [x] It is known who approved the plans: the user, in the app.

## What I would change for the next run
- Type the stop in the target teammate's own panel, and check the teammate's panel for a reply.
- Give the teammate a task that is still unfinished when the stop is sent, so the reassignment can be tested.
- Have the lead end the team itself, so the team folder is removed by the team, not left behind.
