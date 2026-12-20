# Exercise 6: A status line on a timer

**Goal:** Vigilance, not completion: the project tells you how it is, every few minutes, and touches nothing.

**Status: done.**

## The loop prompt
`.claude/loop.md`, committed as `427bedc` before the loop started. It watches three things and prints one line:

    branch <name> @<short-sha> · uncommitted: <N> · funds.json: <relative age>

Every value comes from a read-only git command. If the line equals the last one printed, the loop prints
`no change since last tick` instead. It must not edit, create or delete files, and it must not fix anything.

## The run
- Started as a background session in auto mode, with `/loop 1m` and no prompt of its own, so the loop reads
  `.claude/loop.md`. The first attempt put the prompt after `--mcp-config`, which turned it into a flag value.
  The session started with no prompt, so it was stopped and restarted with the prompt first.
- **Tick 1:** `branch main @427bedc · uncommitted: 0 · funds.json: 13 days ago`.
- **Ticks 2–4:** `no change since last tick`. The second tick said nothing had changed.
- **Break:** from my terminal I created an untracked file, `homework/lessons6_7/loop-break.txt`.
- **Next tick:** `branch main @427bedc · uncommitted: 1 · funds.json: 13 days ago`.
- **Repair:** I removed the file. The following tick printed `uncommitted: 0` again.
- Stopped the loop. `git status --porcelain` was empty afterwards, so the loop changed no file.

## Why one minute
The thing I watch changes when I edit files, which happens in minutes, so a minute is fast enough to catch an
edit before it sits for long. `funds.json` changes once a day, so its age is the slow part of the line.
A shorter interval would repeat the whole conversation many times for no gain. A longer one would
delay the report of my own edits. This is a trade-off I made for the test, not a tuned setting.

## Done when
- [x] Two ticks in a row printed the same one-line format, and the second said nothing had changed.
- [x] After the break, the next tick reported it (`uncommitted: 1`).
- [x] `git status` shows the loop changed no file.
- [x] The interval has a stated reason (above).
