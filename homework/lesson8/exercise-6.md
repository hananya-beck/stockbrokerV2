# Exercise 6: One feature, three teammates

**Goal:** A real feature lands, built in parallel, and every changed file belongs to the teammate who changed it.

**Status: done.** The feature shows each fund's years of history as a sortable column on the page and in the CSV export.

## Feature
"History (years)" column, between blended volatility and the risk-adjusted score. Value = `history_days / 252`, one decimal. A dash when unknown.

## Team and task list
Started with `CLAUDE_CODE_ENABLE_TODO_TOOLS=1`. Lead plus three lanes from exercise 5.

1. Lead: label keys in `src/lib/i18n.js` (both languages).
2. lane-data: `metrics.history_years` in `scripts/fetch_data.py`, tested in `tests/test_fetch_data.py`.
3. lane-core: `formatHistoryYears` in `src/lib/formatting.js`, tested in `tests/js/formatting.test.js`.
4. lane-ui: column in `index.html`. Waited on tasks 1 and 3.

Tasks 2 and 3 ran in parallel. Task 4 waited, then started once lane-core reported.

## Owners of the diff
| File | Owner |
|------|-------|
| `src/lib/i18n.js` | lead |
| `scripts/fetch_data.py`, `tests/test_fetch_data.py` | lane-data |
| `src/lib/formatting.js`, `tests/js/formatting.test.js` | lane-core |
| `index.html` | lane-ui |
| `src/lib/csv.js`, `tests/js/csv.test.js` | lead (added after the team run, see below) |

## After the team run
- **CSV export** did not include the column. Added by the lead, because the user chose to include it. `csv.js` now adds `historyYears` to the row and a column before the score.
- **Browser check** by the lead: the page at `?lang=he` and `?lang=en` shows the column with dashes on the committed data. After a local `fetch_data.py` run, the English page shows values such as 4.9. The regenerated `data/` files were restored with `git checkout`, not committed.
- **Policy audit:** all six mechanical checks pass. Judgement checks: no hard-coded UI text, no new `catch`, `data/funds.json` not in the change.

## Measured
- `npm run check`: 65 JS tests pass.
- `python -m pytest tests -q`: 83 tests pass.
- Team cost and wait time: not measured in this session.

## Done when
- [x] Check command green and the feature works in the browser.
- [x] Every file in the diff has an owner matching exercise 5.
- [x] The task list showed a task that waited on another, then unblocked.
- [ ] How long the team sat waiting for the user: not recorded.
