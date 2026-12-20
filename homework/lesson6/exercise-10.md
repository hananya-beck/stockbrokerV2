# Exercise 10: Save it as a command, with a skeptic

**Goal:** The workflow becomes part of the repo, and stops believing its own first answer.

**Status: partly done.** The saved workflow runs, has named phases and a skeptic stage, and `node` fails on it as expected.
Two points are not met: the look-alike was not flagged, so the skeptic had nothing to refute, and the command was not
checked in a fresh session.

## What was saved
- `.claude/workflows/policy-skeptic.js`, a workflow with two phases: `Review` and `Refute`.
- `Review`: five agents, one per file (`index.html`, `src/lib/csv.js`, `formatting.js`, `i18n.js`, `refresh.js`). Each
  one applies `.claude/agents/policy-reviewer.md`, which is the read-only reviewer from exercise 5. It is given as
  instructions inside the prompt, not as a named agent type, because I did not confirm that `agent()` takes one.
- `Refute`: one skeptic per finding, with `pipeline`, so each finding goes to its skeptic as soon as its file's review
  finishes.

## Plain node
`node .claude/workflows/policy-skeptic.js` fails with `SyntaxError: Illegal return statement`. The top-level
`return results.filter(...)` is not allowed in an ES module. Even without that line, `pipeline` and `agent` are not
imports: the Workflow runtime supplies them, so a plain `node` run has no such functions.

## The run
- Run ID: `wf_1d407b72-e65`, task `wl51lamwx`.
- Agents: 10 (5 review, 5 refute). No errors, no empty results.
- Tokens: 1,033,425. Tool uses: 30. Duration: about 45 seconds.
- The count of 10 sits on the guideline limit for this session (fewer than 10), because the planted file produced
  five findings and each got a skeptic.

## The plant
- `index.html` line 33: `color: var(--muted);` changed to `color: #888888;` in the `.lang-switch button` rule.
- Reverted by hand after the run. `git status` shows only the new workflow file.
- The run was on the main working tree, not a worktree, because the workflow reads its files from the session's
  working directory.

## Results
- **Real violation, confirmed:** `index.html` line 33, `#888888`. The skeptic confirmed it.
- **Look-alike, not reproduced:** `background: transparent;` on line 32 was not flagged this time, so there was no
  look-alike to refute. The task's second half is not met.
- **Other findings, all from the reviewer, not planted:**
  - Lines 275, 327, 363 and 371: the reviewer flagged visible glyphs and punctuation (`▲`/`▼`, parentheses, `%`, ` · `)
    as untranslated text. The skeptic refuted three (parentheses, `%`, separator) and confirmed the arrows.
    I did not judge the arrows myself; they are a borderline case of the i18n rule.
  - The reviewer cited "rule 4" and "rule 5", but `AGENTS.md` does not number its rules, so the skeptic had to match
    them by wording. That is a weakness of the saved prompt, not a result.

## Second run, with the look-alike still in place
- Run ID: `wf_f2c32c68-f43`, task `w08ptzy7g`. The plant (`#888888`) was applied again, and the `transparent` line was
  left as it was.
- Agents: 8 (5 review, 3 refute). No errors. Tokens: 831,217. Tool uses: 22. Duration: about 37 seconds.
- The reviewer flagged the plant (line 33, confirmed) and two borderline punctuation cases (lines 327 and 371, both
  confirmed by the skeptic). It did **not** flag `transparent` on line 32, so no skeptic ran on the look-alike.
- The plant was reverted, and `git status` is clean.
- Result: the look-alike still has not been refuted. Across two runs the reviewer skipped it both times. This is not
  a deterministic result, but it is the observed behaviour so far.

## Third run, with the reviewer told to report colour keywords
- The reviewer prompt now also reports colour keywords (`transparent`, `inherit`, `currentColor`) as rule-4 findings,
  for the skeptic to judge. The plant (`#888888`) was applied again. The plant was reverted afterwards.
- Run ID: `wf_c4aab520-942`, task `wf6p8ni0o`. Agents: 12 (5 review, 7 refute). That is above the session's
  guideline of fewer than 10 agents. The guideline was not checked before this run.
  Tokens: 1,236,643. Tool uses: 34. Duration: about 50 seconds.
- Verdicts:
  - `#888888` (line 33): confirmed, the real violation.
  - `transparent` (line 32): **confirmed**, not refuted. The skeptic argued that `transparent` is a `<color>` value
    (`rgba(0,0,0,0)`), not a non-colour keyword like `none`, and that it is a weak violation. So the look-alike was
    judged a real but minor case, not a false positive. The exercise accepts "refuted, or you can say why not";
    this is the second branch.
  - `inherit` (line 74): refuted. It is a global keyword that takes the parent's colour, so it is a true false positive.
  - `▲`/`▼` (line 275), parentheses (line 326), `%` (line 363), separators (line 371): refuted. Each was judged not
    to be a colour and not translatable text. The skeptic also said the cited "rule 5" does not match
    `AGENTS.md`, because Policy item 5 is about `funds.json`.
- So the look-alike check worked as the exercise intends, but the outcome differs from my expectation: the skeptic
  did not treat `transparent` as a false positive. Whether it should be one is a team decision about what counts as a
  colour value.

## Fresh session check
- A new headless session in the repo (`claude -p`, project settings only, no tools) listed `policy-skeptic` among its
  invocable commands. The check cost about $0.01 and ran no workflow.
- Not checked: that its phases show by name while it runs. That needs a full run, which I did not repeat for this check.

## Not done
- No look-alike case was tested, so the skeptic was not shown to refute a false positive.

## Would change
- Give the reviewer prompt the rule text directly, not "rule N", so the skeptic and reviewer agree on what a rule is.
- Add `transparent` and other CSS keywords to the reviewer's exclusions, so the look-alike is tested on purpose.
