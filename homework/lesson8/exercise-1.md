# Exercise 1: Switch it on, and see what changed

**Goal:** Know what the two switches give the session before any team runs.

**Status: partly done.** The tool lists for both starts were checked. The delegation part and the `CLAUDE.md` line are not done.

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

## Not done
- **Delegation launch:** a delegated piece of work, shown as a teammate that was never called a team. This needs an
  interactive session, which I cannot start from here.
- **`CLAUDE.md` line:** when this project wants the switch off. Not written yet.

## Done when
- [ ] You can name the tools the lead gains from each switch. Named from the lists above, but the team-only part is not separated.
- [ ] A delegation launched as a teammate, and why. Not done.
- [ ] `CLAUDE.md` has one line on when the switch should be off. Not done.
