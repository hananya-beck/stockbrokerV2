# Exercise 8: A gate on "I'm done"

**Goal:** A teammate cannot go idle on red.

**Status: partly done.** The hook is written and tested on a green and a red tree. It is not yet registered in `settings.json`, and no team run has been made with it.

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

## Not done
- **Registration in `.claude/settings.json`.** The write guard blocks agent edits to that file, so the lead cannot add it. The block to add, under `hooks`:

  ```json
  "TeammateIdle": [
    { "hooks": [ { "type": "command", "command": "node \"$CLAUDE_PROJECT_DIR\"/.claude/hooks/teammate-idle-gate.mjs", "timeout": 90 } ] }
  ]
  ```

- **Team run with a red first attempt.** A teammate must try to go idle on red, receive the message, and keep working until green. Then the audit log must show the event with its name, and a green tree must let the teammate go idle silently.

## Done when
- [ ] A teammate tried to stop on red, received the message, and kept working until green.
- [ ] The audit log shows the event, with the teammate's name.
- [ ] On a green tree the hook lets the teammate go idle without a word.
