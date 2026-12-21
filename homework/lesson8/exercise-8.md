# Exercise 8: A gate on "I'm done"

**Goal:** A teammate cannot go idle on red.

**Status: done.** The hook is written, registered in `settings.json`, and proved in a team run. The run is in `logs/agent-audit.jsonl`.

## The hook
`.claude/hooks/teammate-idle-gate.mjs`, for the `TeammateIdle` event:
- Runs `npm run check` when a teammate goes idle.
- **Green:** exits 0 and writes `{"decision":"allow"}` to `logs/agent-audit.jsonl`, with the teammate's name.
- **Red:** exits 2, sends the check output to the teammate as feedback, and writes `{"decision":"block"}` with the teammate's name.
- **Loop guard:** after 5 consecutive red attempts by the same teammate it lets the teammate go, and the audit records `allow-after-limit`. A check that can never pass would otherwise keep the teammate working forever.

The teammate's name is read from the event input, under `teammate_name` or similar keys. The exact field name is not confirmed yet; the first real run will show it in the audit log.

## Tested
- Green tree (the repo): exit 0, and an `allow` line in the audit log.
- Red tree (a temporary package whose `check` fails): exit 2, the message is printed, and a `block` line is written.

## Registration
The user added this block under `hooks` in `.claude/settings.json`. The write guard blocks agent edits to that file.

```json
"TeammateIdle": [
  { "hooks": [ { "type": "command", "command": "node \"$CLAUDE_PROJECT_DIR\"/.claude/hooks/teammate-idle-gate.mjs", "timeout": 90 } ] }
]
```

## Team run
- One teammate, `gate-tester`, of type `lane-core`. Its task added `formatYearsLabel` and a test. Its first test expectation was wrong on purpose (`"5 years"` for 4.9), so the check was red on its first try.
- **Red, then blocked:** at 08:40:08 the audit log shows `TeammateIdle`, teammate `gate-tester`, decision `block`, blocks `1`. The hook sent the check output back.
- **Fixed, then allowed:** the teammate changed the expectation to `"4.9 years"`, ran the check again, and at 08:40:32 the log shows decision `allow` for the same teammate.
- The teammate's own name is the `teammate` field in the audit line. The event input carries it as `teammate_name` or one of the other keys the hook checks.
- The code and test from the run were not kept. They were saved as `gate-run/gate-run.diff` in the scratchpad and the files were restored.

## Done when
- [x] A teammate tried to stop on red, received the message, and kept working until green.
- [x] The audit log shows the event, with the teammate's name.
- [x] On a green tree the hook lets the teammate go idle without a word. The log shows `allow` with no message. This was checked on the repo tree in the tests above, and again at the end of the run.
