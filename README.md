# stockbroker

A small static dashboard for a monthly קרן השתלמות (capital investment fund) deposit:
tracks 7 TASE-listed index funds/ETFs, ranks them by a risk-adjusted score blended
across 1/3/5-year windows (annualized return minus a risk-free rate, ÷ annualized volatility, weighted
25%/35%/40% toward the longer, less noisy windows), and suggests how to split that
month's deposit across them. The 5-year window is not reached yet by the data source
(see Caveats), so today the score uses the 1- and 3-year windows only.

Live site: https://hananya-beck.github.io/stockbrokerV2/

## How it works

- `scripts/fetch_data.py` pulls daily NAV history per fund from bizportal.co.il's
  internal chart endpoint and writes `data/funds.json` (trailing returns, volatility,
  risk-adjusted score, suggested weight).
- `.github/workflows/update-data.yml` runs that script daily via GitHub Actions and
  commits the refreshed `data/funds.json`.
- `index.html` is a static page that reads `data/funds.json` and lets you type in a
  deposit amount to see the suggested ₪ split.

## Architecture

Generated from the codebase-memory graph (`get_architecture`: entry points, layers, call boundaries).

```mermaid
flowchart LR
  subgraph bot["GitHub Actions (daily 05:00 UTC + workflow_dispatch)"]
    wf[".github/workflows/update-data.yml"]
  end
  subgraph py["scripts/fetch_data.py"]
    main["main()"] --> cm["compute_metrics()"]
    cm --> tr["trailing_return()"]
    cm --> ar["annualized_return()"]
    cm --> av["annualized_volatility()"]
    main --> aw["allocate_weights()"]
  end
  biz[("bizportal.co.il")]
  cfg["data/funds_config.json"]
  data[("data/funds.json")]
  wf --> main
  cfg --> main
  biz --> main
  main --> data

  subgraph page["index.html (DOM + fetch)"]
    showData["showData() / load()"] --> render["render()"]
    refresh["refresh button"]
  end
  subgraph lib["src/lib (pure, unit-tested)"]
    fmt["formatting.js<br/>buildFundRowViewModel, formatScore,<br/>computeAllocationAmount, summarizeAllocation"]
    rf["refresh.js<br/>pickDispatchedRun, describeRunState,<br/>describeApiError, isPastDeadline"]
  end
  data --> showData
  render --> fmt
  refresh --> rf
  refresh -->|"workflow_dispatch"| gh[("api.github.com")]
  gh --> wf

  tests["tests/test_fetch_data.py"] -.-> cm
  tests -.-> aw
```

## The 7 funds

| Security ID | Name |
|---|---|
| 5141775 | Israel Defense Forces (TA Defense index) |
| 5109889 | TASE 125 |
| 1168723 | Renewable Energy |
| 1159243 | Nasdaq 100 (unhedged, Barclays) |
| 5131081 | Technology TA |
| 5141312 | Banks |
| 5130604 | Infrastructure |

Edit `data/funds_config.json` to add/remove/rename funds.

## Caveats

- Data comes from an undocumented internal endpoint on bizportal.co.il, scraped
  without an official API — it can break if the site changes, and this is a
  gray area relative to their terms of service.
- bizportal returns about 4.9 years of history, and the 5-year window needs 5.0 years.
  So no fund has a 5-year window today, the 40% weight is unused, and the 1-year and
  3-year weights are renormalised (about 42% and 58%). Fixing this needs another data
  source or endpoint, and changing the window changes every score.
- The risk-free rate defaults to 4% a year (`DEFAULT_RISK_FREE_RATE` in
  `scripts/fetch_data.py`). A run can override it with `risk_free_rate` in
  `data/funds_config.json`.
- The repo and site are public, so this fund list is publicly visible.
- This is **not financial advice**. It's a simple momentum/volatility heuristic over
  recent history, not a prediction of future performance. Always sanity-check the
  numbers against the source before acting on them.

## Local dev

```bash
python scripts/fetch_data.py   # regenerates data/funds.json
python -m http.server          # serve index.html locally
```

Tests and checks:

```bash
npm run check                  # typecheck, lint and the JS tests (run before a front-end commit)
python -m pytest tests -q      # the Python tests
```

The repo has no build step. GitHub Pages serves the committed files as they are.

### Claude Code setup

1. Run `npm ci` once. It installs what the `stockbroker` MCP server needs
   (`mcp/stockbroker.js`); without it the server fails to start.
2. Start Claude Code in this folder, accept the trust dialog, and approve the
   `stockbroker` server (`/mcp` shows its status).

`STOCKBROKER_DATA_PATH` defaults to `data/funds.json` in `.mcp.json`. Set it only
to point the server at another data file.

## Course work

The repo also holds the write-ups for the course exercises:

- `homework/lessonN/exercise-M.md`: one write-up per exercise, with its goal, what was
  done, and the "Done when" checklist.
- `prompts/`: the prompts and briefs used for development.
- `.claude/`: the agent, rule, hook and command files the homework built.
