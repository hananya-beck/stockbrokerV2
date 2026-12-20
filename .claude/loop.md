Print exactly one line and nothing else, in this format:
branch <name> @<short-sha> · uncommitted: <N> · funds.json: <relative age>

Get the values with read-only commands only:
- branch and sha: `git rev-parse --abbrev-ref HEAD` and `git rev-parse --short HEAD`
- uncommitted: `git status --porcelain | wc -l`
- funds.json: `git log -1 --format=%cr -- data/funds.json`

If the line you would print equals the last line you printed in this session, print only: no change since last tick

Do not edit, create or delete any file. Do not run any command that writes to the repo or to git.
Do not fix anything you see; only report it.
