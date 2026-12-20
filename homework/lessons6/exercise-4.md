# Exercise 4: Make it say "impossible"

**Goal:** Know how a goal fails before you leave one running overnight.

**Status: done.** Each run used a background session in read-only mode (`Read,Grep,Glob`, `dontAsk`), so no
command was run and no file was changed. Every session was stopped afterwards, and no goal stays set.

## 1. A condition that cannot be met
- **Condition:** `scripts/headless-findings.mjs` contains the word `audit` and does not contain the word `audit`.
- **Turn limit:** 3.
- **Result:** `Goal couldn't be achieved`.
- **Reason given by the evaluator:** the end state is self-contradictory, so it cannot be satisfied. The
  file still contains `audit`, so the condition is not met.

## 2. A condition that cannot be judged
- **Condition:** the project is good enough to ship.
- **Turn limit:** 3.
- **Result:** the goal was not achieved. The session ran past its turn limit and was paused by the
  evaluator. Its last report said it could not verify anything: `npm run check` and `pytest` could not run
  because Bash was disabled, and nothing it could print proved the claim.
- **What stopped it:** the turn limit, plus the evaluator's verdict. It did not pass on its own.

## 3. The rewritten condition, now judgeable
- **Condition:** `scripts/headless-findings.mjs` contains a line starting with `export function interpret`.
- **Proof to print:** the Grep output line with its line number.
- **Turn limit:** 3.
- **Result:** `Goal achieved` in 1 turn. The printed proof was
  `scripts\headless-findings.mjs:33:export function interpret(envelope) {`.
- **Why this one is judgeable:** the proof is a line the worker prints with a line number, so the evaluator can
  check it from the transcript alone.

## What to take away
- A contradiction is reported right away, with the reason. It does not run out the clock.
- A condition with no printable proof runs until the turn limit, and the evaluator cannot approve it.
- Make the proof something the worker prints. Judging from a sentence it wrote is not enough.

## Done when
- [x] Saw `Goal couldn't be achieved` and recorded the reason from the evaluator.
- [x] Recorded what stopped the unjudgeable goal: the turn limit and the evaluator's verdict.
- [x] The rewritten condition was achieved for the right reason, and no goal is left set in the session.
