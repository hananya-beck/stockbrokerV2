# Exercise 9: Your first workflow, read before you approve

**Goal:** One question, asked of every part of the codebase at once, by a script you have read.

**Status: done.** The workflow ran in the background and finished with no errors. It was run by the Workflow tool
from a script I wrote and the user read and approved. It was not started by the trigger word.

## The question
Does each UI file use only colours from `src/styles/tokens.css`, with no hard-coded colour? This is the
`CLAUDE.md` rule "never hard-code a color". The question is the same for every file, so it fits a workflow.

## Before approval (what the script would do)
- Agents that would start: 5, one per file (`index.html`, `src/lib/csv.js`, `src/lib/formatting.js`,
  `src/lib/i18n.js`, `src/lib/refresh.js`).
- Phases: 1 (`Review`).
- Models: the default model of the run, not set in the script.
- Tools: read only (Read and Grep). Nothing edits files.
- Script: `C:\Users\Hananya\AppData\Local\Temp\claude\s\334611604388\scratchpad\ex9-workflow.js`

## The run
- Run ID: `wf_d195bec2-c09`, background task `wprj3bg5v`.
- Agents: 5 started, 5 done, 0 errors, 0 empty results.
- Tokens: 520,923 across the subagents.
- Tool uses: 15.
- Duration: about 12.7 seconds (roughly 0.2 minutes).

## Result
- `src/lib/csv.js`, `formatting.js`, `i18n.js`, `refresh.js`: no violations.
- `index.html` line 32: `background: transparent;` was flagged.

## Checked by hand
`transparent` is a CSS keyword meaning "no colour". It is not a colour value, so this flag is a false positive.
The agent's prompt named "a named colour such as red", and `transparent` is close enough to a colour name to match.
Nothing in the files needs changing.

## Would change
- The prompt should exclude CSS keywords like `transparent`, `inherit` and `currentColor`. Otherwise the look-alike
  shows up as a violation. This is the look-alike case that exercise 10 needs.
- A per-file question with 5 agents costs about 0.5 million tokens. Use a single agent for a question that a grep
  can answer, and use a workflow only when each file needs judgment.

## Done when
- [x] Before approving, the number of agents, phases and models was stated (5 agents, 1 phase, default model).
- [x] The run finished, and it was followed in `/workflows`.
- [x] Agents, tokens and minutes were noted, and one thing in the script was changed (see Would change).
