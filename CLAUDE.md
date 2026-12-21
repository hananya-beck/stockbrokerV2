@AGENTS.md

## Extensions and their rungs

The ladder is rule → command → skill → plugin → MCP, lightest first. The mod sits outside it: it is the only extension that draws a pane.

- `AGENTS.md`, `CLAUDE.md`, `.claude/rules/git-workflow.md`: rules, loaded every session. The policy and the commit rules apply to all work.
- `src/lib/CLAUDE.md` and the five path-scoped rules in `.claude/rules/`: rules that load only for their own files.
- `.claude/commands/add-fund.md`: a command, because it writes config and commits, so the person starts it with `/add-fund` rather than a description match.
- `.claude/skills/policy-review`: a skill, because it is a procedure used now and then, not on every session. It runs forked onto the agent.
- `.claude/skills/bmad-*` (29 skills): skills for the BMAD workflow. Each adds a description to every session, so they are the heaviest skills here. Moving them to a plugin is proposed, not done.
- `.claude/agents/policy-reviewer.md`: an agent, because a read-only reviewer needs its own window and tool list.
- `marketplace/stockbroker-tools`: a plugin, because teammates get the policy skill, the fund-compare command and the reminder hook from one install.
- `marketplace/stock-browser`: a mod, because it draws the StockBrowser pane, which only a mod can do.
- `.mcp.json` `stockbroker`: an MCP server, because `fund_metrics` answers fund questions in any chat without a file read. A command would need the person to type it. context7 was removed from the team file.

## Choosing a run shape, with measured cost

Measured on this repo (homework exercises 1–10). Try the first row that fits; use a heavier one only when the lighter one cannot answer.

| Shape of the work | Tool | What it cost here | Do not use when |
|---|---|---|---|
| One fixed question, answer must be machine-readable | Headless script (`scripts/headless-findings.mjs`) | $0.030 and 2 turns for one audit, measured with a $1.00 cap | The answer needs judgement a schema cannot hold |
| One goal that a printed proof can settle | `/goal` | 1 turn, about 1.3k tokens, achieved (exercise 5) | No output can prove the condition: an unjudgeable goal ran to its turn limit (exercise 4) |
| Watch something on a timer and report | `/loop` on a fixed interval | 290 assistant turns in the exercise 8 session, about 37.6M cache-read tokens; every tick resends the session | The watched thing changes rarely, or the session is long and the interval short |
| The same question for every file | Workflow | 5 agents, 520,923 tokens, 12.7 s (exercise 9); 8–12 agents, 0.83–1.24M tokens (exercise 10) | One search answers it: the colour check was redone with one Grep call and 0 subagent tokens |
| Pieces that split by file, each with its own owner | Agent team of lanes (`.claude/agents/lane-*.md`, Sonnet) | 3 agents (lead + 2 lanes), 67 model calls, 25,350 output tokens, 4.98M cache-read tokens, of which the lead's session is 4.02M (exercise 9, measured from transcripts) | One file or one read: a teammate shares the window and adds its own cost (exercise 1) |

Agent teams (`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` in `.claude/settings.json`) stay on only for work that splits into independent pieces; for one read or one edit, turn it off, because a teammate runs in the same window and spends its own tokens (exercise 1).

Team work is split by lane (`.claude/agents/lane-*.md`): each file has one owner, and a teammate who needs a change in another lane's file messages that owner instead of editing it (exercises 5 and 7).
