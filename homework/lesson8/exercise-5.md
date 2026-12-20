# Exercise 5: Draw the lanes first

**Goal:** Before anyone writes code, every file in the project has exactly one owner.

**Status: done.** Three lane agent files exist. Every tracked file in the project has one owner, except generated data, which has an owner who may only regenerate it.

## The lanes
Three layers of this project, one agent file each:
- **lane-data** (`.claude/agents/lane-data.md`): `scripts/fetch_data.py`, `tests/test_fetch_data.py`, `data/funds_config.json`. The generated `data/funds.json` and `data/nav-history.json` belong here too, but lane-data may only regenerate them with the script, never hand-edit them. Done: `python -m pytest tests/test_fetch_data.py -q`.
- **lane-core** (`.claude/agents/lane-core.md`): `src/lib/csv.js`, `formatting.js`, `refresh.js`, `src/lib/CLAUDE.md`, and their three tests in `tests/js/`. Done: `node --test` on those three files.
- **lane-ui** (`.claude/agents/lane-ui.md`): `index.html` and `src/styles/`. Done: `npm run check`.

## Kept by the lead
- `src/lib/i18n.js` and `tests/js/i18n.test.js`: shared strings that both the page and the core use.
- `tests/js/mcp.test.js` and `mcp/`: the MCP server.
- `AGENTS.md`, `CLAUDE.md`, `.claude/**`, `.github/**`, `marketplace/`, `_bmad/`, `prompts/`, `homework/`.
- `package.json`, `package-lock.json`, `eslint.config.js`, `jsconfig.json`, `README.md`, `CONTRACT.md`, `.mcp.json`, `.gitignore`, `.gitattributes`.
- `scripts/*.mjs`: the headless and cost-audit scripts.

## Checks
- No path is owned by two agents. Each path above is named once.
- The lead's files are named in all three lane files, so each lane knows who keeps them.
- Each lane file says what "done" means as a command that passes or fails.
- Each lane file says whom to message for a foreign change: the owner, by name.

## Not done
- No team was run on these lanes. Exercise 6 uses them.

## Done when
- [x] No path is owned by two agents; the lead-kept files are named in all three.
- [x] Each file says what "done" means for that role, as a command that can pass or fail.
- [x] A teammate who needs a foreign file knows whom to message, and with what.
