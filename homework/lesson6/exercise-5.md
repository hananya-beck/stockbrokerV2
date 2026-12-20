# Exercise 5: A real feature under a goal

**Goal:** A feature ships while you do something else.

**Status: partly done.** The feature was built under a goal, is wired into the page, and the check is green.
The page was checked in a browser, and the audit-log check was not done. The commits are on `main`, not pushed.

## The feature
`formatIls(amount)` in `src/lib/formatting.js`: returns the shekel sign, comma thousands separators and
whole shekels, and the dash for `null` or `undefined`.

## Steps
1. **Test first, committed red.** `tests/js/formatting.test.js` got three `formatIls` tests. Commit `4fb881a`.
   My first version of this edit did not add the import (the file has CRLF endings and my search used LF), so
   the red state was a `ReferenceError`, not the missing function.
2. **Import fix.** Commit `376b664` adds only the `formatIls` import. The test cases are unchanged.
3. **Feature under a goal.** An auto-mode background session implemented `formatIls` and stopped
   because the test import was wrong. It refused to edit `tests/` (the goal forbids it), so it reported
   the problem instead. After the import fix, a second auto-mode goal ran with the test file off limits.
4. **Feature commit.** Commit `7f27dca` adds the feature. I restored one stray whitespace change
   (`RELATIVE_UNITS =`) that the first session had made.

## Proof (second goal, reported by the session)
- Condition: `npm run check` exits 0, and `tests/js/formatting.test.js` is unchanged since `376b664`.
- Result: `Goal achieved`, 1 turn, about 1.3k tokens.
- Independent check in the worktree: `npm run check` exits 0, 61 tests pass, 0 fail.
- `git diff --name-only 376b664 -- tests/` prints nothing, so the test file is unchanged.

## Where the commits are
The three feature commits were cherry-picked onto `main` as `c3c0cf2`, `bdf0b3e` and `856e67a`, in their
original order. Nothing was pushed. The red commit `c3c0cf2` was red only between that commit and `bdf0b3e`.

## UI wiring
`index.html` now uses `formatIls` for the table amount cell and the summary total. The page previously used
`toLocaleString` with the page locale. `formatIls` formats with `en-US` grouping in both languages. Checked in a browser: Hebrew shows
`₪12,345` and rows `₪2,574`, with no console errors, and English shows `₪1,000` in the summary.

## Done when
- [x] The feature works in the browser. Opened on a local server in Hebrew and English: amounts and summary render, and the console has no errors.
- [x] The check is green (exit 0, 61 pass, 0 fail).
- [x] The test file is unchanged since the commit it was last changed in (`git diff` is empty).
- [ ] The audit log shows what ran while you were gone. Not checked.
- [ ] The commit message records the turns and tokens the goal reported. The feature commit does not
  include them yet; the reported figures are in this file.
