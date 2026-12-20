# Exercise 4: Subagent or teammate?

**Goal:** You can tell, for a given job, whether it needs a conversation or just a result.

**Status: done, with a thin exchange.** Runs 1 and 2 used the same agent file, and both costs are measured. Run 2 had no messaging tool, so its agreement did not come from a conversation. Run 3, in a new session, had messaging, but the exchange was one message and one concession.

## The question
"Does `score_basis` become `partial_history` for any fund in `data/funds.json`?" Answer from the code and the data, with file and line.

## Agent file
`.claude/agents/horizon-debater.md`, unchanged in both runs. Tools: `Read`, `Grep`, `Glob`. Model: `haiku`.

## Run 1: plain subagent
- Launched with the Agent tool and no name, so it returned a summary and did not join a team.
- Position given to it: "no".
- Result: **yes**. It could not defend "no" because the data contradicts it.
  - `data/funds.json:162`: fund 5141775 has `"score_basis": "partial_history"`, with `history_days` 230 at line 165.
  - The other six funds have `"long_horizons"` (lines 18, 42, 66, 90, 114, 138).
- Cost: 22,994 tokens, 2 tool calls, 9.3 s.

## Run 2: teammates in a team of two
- Launched with the Agent tool and a name each: `peer-no` and `peer-yes`. Their positions were opposite, and each was told to convince the other before reporting.
- Result: both reported **yes**, with the same file and line evidence.
- Cost: `peer-yes` 25,964 tokens, 6 tool calls, 21.3 s. `peer-no` 25,559 tokens, 6 tool calls, 27.1 s. Team total: 51,523 tokens.

## What the team found that the subagent did not
Nothing. The answer and the evidence were the same. The data settled the question, so the team did not change the result.

## Run 3: teammates with messaging, new session
The agent file was changed to add `SendMessage` (commit `7611295`). A new session loaded it, so both teammates had the tool.

- `peer-no2` started at "no", then conceded after reading `data/funds.json:162`. The concession was the only message that changed a position.
- `peer-yes2` reported that it did not get a reply from `peer-no2`. The agreement arrived afterwards.
- Both report the same answer: **yes**, fund 5141775 only.
- The exchange was one evidence message and one concession, not a back-and-forth.
- Cost: not captured for this run.

## Why the agreement is not from a conversation (runs 1 and 2)
The agents did not exchange messages. `peer-yes` said it had no messaging tool, and `peer-no` said the same. The agent file has no `SendMessage`, so the instruction to "message the peer" could not be carried out. Both agreed because the data file was the same for both.

This matters for the exercise. A real teammate exchange needs the messaging tool, which this agent setup did not give. The earlier debate in exercise 2 did exchange messages, because those debaters were team members spawned with the team's own messaging.

## Done when
- [x] Both runs used the same `.md` file, unchanged.
- [x] One thing the team found that the subagent did not: **none**. The answer matched, and the team did not change it.
- [x] Both costs are measured. Subagent: 22,994 tokens. Team: 51,523 tokens across two agents (run 2). Run 3 cost not captured.
- [ ] A real back-and-forth between teammates. Run 3 had messages, but only one changed a position.
