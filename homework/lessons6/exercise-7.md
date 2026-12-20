# Exercise 7: Three ways a loop ends

**Goal:** Never find a loop still running that you thought you had stopped.

**Status: done, with substitutes.** The background sessions were stopped with `claude stop`, not with the
interactive key the exercise describes. The listing and cancel were done with `claude -p --resume`, not by
asking the live session.

## Two loops, same watch
- **Fixed interval:** `/loop 1m` in background session `ex7-fixed` (`3bb270c8`). It reads `.claude/loop.md`.
- **Self-paced:** `/loop` with no interval in background session `ex7-self` (`c3b6960b`). It also reads
  `.claude/loop.md`, but Claude picks the wait.
- **Self-paced delay:** the first tick ran and Claude chose a fallback check-in of **1200 seconds (20 minutes)**,
  because nothing was gated on an event and no Monitor was armed.

## Stopping each
- **Self-paced, while waiting:** stopped with `claude stop c3b6960b`. Its state is `stopped`.
- **Fixed interval, same stop:** `ex7-fixed` kept ticking after the self-paced session stopped. Its last ticks
  still said `no change since last tick`.
- **Limit of this check:** the exercise asks for the same key in the interactive view. `claude stop` is a
  different mechanism, so this shows the two loops are independent, but not the key behaviour itself.

## What is still scheduled, and resume
- **Stop the fixed session, then resume it** (`claude -p --resume`, which needs the background session stopped
  first). Listing its scheduled tasks showed one task: `d92a6eb8`, every minute, recurring and session-only,
  with prompt `<<loop.md>>`. So the fixed-interval loop came back as a scheduled task.
- **Self-paced session:** I did not resume it. The fact that it has no pending wake-up is from its stop, not from
  a resumed listing.
- **Cancel and list again:** `d92a6eb8` was cancelled, and the next listing returned `No scheduled jobs.`

## Done when
- [x] A self-paced loop was stopped while it waited, and the fixed one kept running with the same stop
  mechanism (`claude stop`, not the interactive key).
- [x] Scheduled tasks were listed, one was cancelled, and the second listing was empty.
- [x] The session was resumed, and the kind that came back was the fixed-interval loop.
- [x] The self-paced delay and its reason were written down (1200 seconds, no event to watch).
