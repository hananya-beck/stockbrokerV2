# Exercise 1: Switch it on, and see what changed

**Goal:** Know what the two switches give the session before any team runs.

**Status: done.** The tool lists for both starts were checked, a delegated task ran as a teammate, and the `CLAUDE.md` line is written.

## Setup
- `.claude/settings.json` has `"env": { "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1" }` after `"model"`. The user added it by hand,
  because the repo's hook blocks agent edits to that file. The file parses, and `npm run check` passes with 61 tests.
- Branch: not created. The repo rule is to work on `main`, so the course's `feat/level-8` step was skipped.

## Plain start versus task-list start
The tool list came from `claude -p` with project settings and no tools. The prompt was "list every tool name you have access
to". Each run was headless, not an interactive session, so the list is the same one the session reports.

- **Plain start:** the Task tools `TaskCreate`, `TaskGet`, `TaskList` and `TaskUpdate` are absent. `TaskStop` is present.
  `SendMessage` and `TaskStop` are present, which is the mailbox side of a team.
- **Task-list start** (`CLAUDE_CODE_ENABLE_TODO_TOOLS=1`): the four Task tools are added, so the lead can create, read, list
  and update shared tasks.

Both runs had the agent-teams variable from `settings.json`, so the list does not show what the team switch alone adds. That
would need a run with the variable set to `0`.

## Cost of the checks
- Task-list run: $0.284, one turn.
- Plain run: first try hit a $0.30 cap and returned nothing, which is the `error_max_budget_usd` case. The second try with a
  $1.00 cap cost $0.303, one turn.

## Delegation launch (teams on)
Run in an interactive session in the project folder, with the switch on. The prompt was: "create a team with one member; have
it summarise `src/lib/CLAUDE.md` in three sentences and return the summary".

- The lead used the Agent tool and reported "Spawned a teammate, lib-summarizer". It ran in the background.
- The teammate sent its summary back to the lead as a message, then reported "finished". It changed no files.
- The summary covered: named exports and no default exports, pure functions with no fetch, DOM or `Date.now()`, JSDoc on every
  export, and a `tests/js/x.test.js` file for every module.
- The teammate opened in the same window as the lead, not in a separate pane (seen by the user).
- Two hooks failed during the run: a `UserPromptSubmit` hook and a `Stop` hook, both with exit code 1 and no stderr output.
  The cause is not known yet.

## CLAUDE.md line
Added to `CLAUDE.md`: keep agent teams on only for independent pieces of work, and turn them off for one read or one edit.
The reason is that a teammate runs in the same window and spends its own tokens.

## Done when
- [x] You can name the tools the lead gains from each switch. Named from the lists above, but the team-only part is not separated.
- [x] A delegation launched as a teammate, and why. The lead spawned it with the Agent tool, and the teammate reported back to the lead.
- [x] `CLAUDE.md` has one line on when the switch should be off.
