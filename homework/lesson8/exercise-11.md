# Exercise 11: Your adoption plan

**Goal:** A short pilot plan for using agent teams in this repo, with a decision at the end.

**Status: done as a plan. Not yet run.** The plan uses only what exercises 1–10 measured. Anything not measured is marked as a guess.

## 1. What the pilot is for
Agent teams are useful only when the work splits into pieces that touch different files. Exercise 7 showed the failure they prevent: two teammates editing the same file without lanes. Exercise 10 showed the cost: most of a team's spend is cache reads by a long lead session.

The pilot answers one question: **does a lane team finish a split task with no shared-file collisions, a green check, and a cost we can predict?**

## 2. Scope
- **Repo:** `stockbrokerV2` only. No other repo.
- **Work:** tasks that split by file across the three lanes (`lane-core` for `src/lib/`, `lane-data` for the fetch script and data, `lane-ui` for `index.html` and styles). One-file edits and single reads stay outside the pilot.
- **Length:** four weeks, with at most one team run per week. Three runs is a small sample, so the decision is about the pattern, not a statistic.

## 3. Setup that is already in place
- Lane definitions in `.claude/agents/lane-*.md`, each with one owner per file (exercise 5).
- The `TeammateIdle` gate in `.claude/hooks/teammate-idle-gate.mjs`, which blocks a teammate from going idle while `npm run check` is red (exercise 8).
- `CLAUDE.md` has the run-shape table, with a measured row for teams (exercise 10).

## 4. Rules for each run
1. **Start a fresh lead session** before spawning the team. The lead's cache reads were 81% of the exercise 9 cost, so a long lead session is the first thing to avoid.
2. **Lead writes a plan first** and waits for the user's approval in the app. A teammate's or the lead's message is not approval.
3. **Each lane edits only its own files.** A change in another lane's file goes through a message to that lane's owner.
4. **Stop a teammate in its own panel.** A stop typed in another teammate's panel does not reach the lead (exercise 9). After the stop, check the panel row, the team folder and the audit log. A teammate's own "Stopped" is not evidence.
5. **End the team through the lead.** The lead removes the team folder, and the user checks `git status --short` afterward.
6. **No commit or push by a teammate.** The user commits after the check is green.

## 5. Measuring each run
After every run, record the numbers the same way as exercise 10: model calls, output tokens, cache writes and cache reads, per agent. Keep the transcript files, because the numbers come from them.

Add one line to the table in `CLAUDE.md` only if a run changes what the table says.

## 6. Pass and fail
A run **passes** if all of these hold:
- No file was edited by two lanes.
- The final `npm run check` is green, and the gate's audit log shows an `allow` for each teammate.
- The lead's cache reads are below **2M** (this threshold is a guess, to be checked against the three runs).
- Any stop was seen in the target teammate's panel, and the team folder was removed.

A run **fails** if a shared file was edited by two teammates, or if a stop could not be confirmed. A failed run stops the pilot, and we go back to single-session work.

## 7. Known risks
- **Stop messages:** the wrong panel receives them. The rule in section 4 covers this.
- **Worktree isolation:** in exercise 2 the spawn failed until a new session was started. If a spawn fails with an isolation error, start a new session. Do not work around it.
- **Git in worktrees:** `git` inside a worktree can report "dubious ownership". I did not change git's settings. The first step is to check the owner, not to add a `safe.directory` exception blindly.
- **Node on PATH:** the default `node` on this machine fails. Use `"/c/Program Files/Volta/node.exe"` for the tests.
- **Agent definitions load at session start.** An edit to `.claude/agents/*.md` does not reach a running session.
- **Teammates' own reports:** a teammate that says "done" or "stopped" has not proved it. Use the audit log, the transcript, or the panel.

## 8. Rollback
Set `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` to `"0"` (or remove it) in `.claude/settings.json`. The user makes that edit by hand, because the write guard blocks agent edits to that file. Work then goes back to one session, with no other change.

## 9. Decision at the end of week four
- **Continue** if all three runs passed and the cost stayed predictable.
- **Narrow** if the runs passed but cost was high. Keep teams only for work that splits across three or more files.
- **Stop** if any run failed on a collision or on an unconfirmed stop.

The decision is the user's. The lead cannot make it, and neither can a teammate.

## Done when
- [x] The plan names the scope, the rules, the measures, the pass and fail conditions, the risks, the rollback and the decision.
- [x] Every number in the plan is either measured in exercises 1–10 or marked as a guess.
