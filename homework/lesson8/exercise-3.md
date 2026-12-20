# Exercise 3: Read the mailbox

**Goal:** The team stops being magic: you have seen the files it runs on.

**Status: partly done.** A real inbox entry was captured and its fields are named. The team's surviving directory and the teammate transcript path are not checked for this run.

## Setup
- Clean tree before the run: `git status --short` printed nothing, commit `8184804`.
- Team: `session-9f5aff38`, created by the lead of the user's session. The name `mailbox-test` from the prompt was not used by the build.
- Members: `team-lead`, `reader-a`, `reader-b`. The two readers are general-purpose agents on haiku.
- A watcher copied each non-empty file under `~/.claude/teams` and `~/.claude/tasks` while the team ran. It was started before the prompt. The copies are in `C:/Users/Hananya/mailbox-capture`.

## What the run did
1. The lead told `reader-b` to wait for a new message from `reader-a`, then read line 1 of `AGENTS.md`.
2. `reader-a` read line 1 of `CLAUDE.md` and sent it to `reader-b`.
3. `reader-b` sent the result to the lead.
4. `reader-a` reported to the lead as well.

No file was changed.

## Inbox entry, as captured
The file is `teams/session-9f5aff38/inboxes/reader-b.json`. It holds an array, one object per message. The entry from `reader-a`:

```json
{
  "from": "reader-a",
  "text": "Mailbox test: first line of CLAUDE.md is @AGENTS.md",
  "summary": "Mailbox test message to reader-b (run 2)",
  "timestamp": "2026-12-20T22:03:19.880Z",
  "color": "blue",
  "msgV": 1,
  "msg_id": "89ee2805-5837-422e-93b3-da40a04779c1",
  "type": "message",
  "read": false
}
```

Fields:
- `from`: the sender's name.
- `text`: the message body.
- `summary`: a short label the sender gives.
- `timestamp`: UTC, ISO format.
- `color`: the sender's colour in the team.
- `msgV`, `type`: format version and message kind.
- `msg_id`: a unique id.
- `read`: `false` until the recipient reads it.

Idle notices are stored the same way. The `text` field holds a JSON string with `"type":"idle_notification"`, as seen in `team-lead.json`.

## Where the files live
- One inbox file per recipient, named after the recipient, under `teams/<team>/inboxes/`.
- A team config at `teams/<team>/config.json` lists the members.
- Task files under `tasks/<team>/` were not written, because this session did not use the task-list switch.

## After the session ended
- `~/.claude/teams/session-9f5aff38` was **removed**. The team config and the inboxes did not survive.
- `~/.claude/tasks/session-9f5aff38` **survived**, but it is empty. No task files were written in this run.
- The teammate transcripts **survived**, under `~/.claude/projects/C--Users-Hananya--local-bin-stockbrokerV2/9f5aff38-8371-4394-9e25-6be32583a104/subagents/`: `agent-areader-a-802f925aec388812.jsonl` and `agent-areader-b-79285ed578dfaafe.jsonl`, each with a `.meta.json` beside it.

So the team's live state (config and inboxes) is temporary, while the transcripts are kept with the project.

## Done when
- [x] You can show one real inbox entry and name its fields.
- [x] You can say how the team is named, and which of its directories survives the session.
- [x] You found where a teammate's own transcript is stored.
