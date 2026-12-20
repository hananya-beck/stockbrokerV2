# Exercise 2: Start it, leave it, stop it

**Goal:** A session that keeps running after its window closes, and that you can still find, read and end.

## What was done
- **Session A (`ex2-a`):** started with `claude --bg`, a read-only task (read `AGENTS.md` and
  `homework/lessons6_7`, list each file with its line count and a one-sentence summary). It finished
  as `idle` / `done`. Its output was read with `claude logs 8b13d017`, without attaching.
- **Session B (`ex2-b`):** started the same way on `src/lib` and `tests`, then stopped with
  `claude stop d376d609` while it was still `working`. `claude agents --json --all` shows it as `stopped`.
- **Reopening B:** `claude attach d376d609` showed the stopped conversation's transcript. Attaching
  also restarted the session, so it was running again until I stopped it a second time.

## Commands used
- `claude --bg --name <name> "<prompt>" <read-only flags>`: start in the background. A prompt must come
  before `--mcp-config`, or it is read as that flag's value.
- `claude agents --json --all`: list all background sessions, with `status` and `state`.
- `claude logs <id>`: print recent output without attaching.
- `claude stop <id>`: stop a session. Its conversation is kept.
- `claude attach <id>`: reopen an interactive view. It restarts a stopped session.
- `claude rm <id>` exists for removing a session. It was not used, so the stopped conversation remains.

## How to tell a run has finished
- `claude agents --json --all` shows `status: idle` and `state: done` when a run finished on its own.
- A stopped session shows `state` missing and `status: stopped`.
- `claude logs <id>` ends with the final answer when the run is done.

## Problems found
- The scratch folder was not a trusted workspace, so a background session could not start there. The
  trust prompt has to be accepted once in an interactive `claude` run. This repo was used instead.
- A prompt placed after the flags was read as `--mcp-config`, and the session started with no prompt.
- `attach` on a stopped session restarts it. Stop it again if you only wanted to read it.

## Done when
- [x] Listed background sessions and read one's output without attaching (`claude logs 8b13d017`).
- [x] The session that was ended shows as `stopped`, and its conversation could still be reopened with
  `claude attach d376d609`.
- [x] Written down how to tell a run has finished when not watching: `status` and `state` from
  `claude agents --json --all`, and the final answer at the end of `claude logs`.
