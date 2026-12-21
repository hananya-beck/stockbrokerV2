# Exercise 10: What the team cost

**Goal:** Put a measured team row in the run-shape table, and write down which model the team runs on and why.

**Status: done.** The team row is in `CLAUDE.md`. The model decision is below. The numbers come from the exercise 9 run, measured from the transcripts.

## How it was measured
- Source: the transcript files of the exercise 9 team. The lead's transcript is `C--Users-Hananya--local-bin-stockbrokerV2--claude-worktrees-lane-core-tests/a129f793-….jsonl`, and the two teammates' transcripts are in its `subagents/` folder.
- Each assistant message carries a `usage` block. Messages were counted once per message id, so repeated content blocks are not double-counted.
- Four counts are kept apart: new input, output, cache writes and cache reads. Cache reads are the part that grows when a long session is resent on every call. Dollar cost was not computed.

## Result

| Agent | Model calls | New input | Output | Cache writes | Cache reads |
|---|---|---|---|---|---|
| Lead (`team-lead`) | 37 | 100 | 15,530 | 125,657 | 4,021,129 |
| `lane-core-a` | 13 | 31 | 4,191 | 37,592 | 397,918 |
| `lane-core-b` | 17 | 38 | 5,629 | 23,041 | 558,650 |
| **Team total** | **67** | **169** | **25,350** | **186,290** | **4,977,697** |

Two numbers stand out:
- The lead's cache reads are 81% of the team total (4.02M of 4.98M). The lead session was long, and every call resent it.
- The two lanes together read 0.96M from cache, about 19% of the total. They produced 9,820 output tokens, against the lead's 15,530.

This is not comparable to the exercise 4 figure (51,523 tokens for two agents). That figure counted tokens differently and used a different session.

## Model decision
- **Lanes (`lane-core`, `lane-data`, `lane-ui`): Sonnet**, as the frontmatter already says. They do the edits and tests, and their output was 9,820 tokens for two tasks.
- **Horizon debaters (`horizon-debater`): Haiku**, as the frontmatter says. They only read and argue, and exercise 2 gave a clear verdict without edits.
- **Lead: unchanged.** Changing the lead's model would not help much: the cost is in cache reads of its long session, not in the lead's output.
- **The lever that matters:** start the lead in a fresh, short session before spawning the team. Cache reads are the cost driver, and a lead that has been running for hours resends all of it on every call.

## Done when
- [x] The team row is in the run-shape table in `CLAUDE.md`, with the measured numbers and the source.
- [x] The model decision is written down, with the reason for each agent.
