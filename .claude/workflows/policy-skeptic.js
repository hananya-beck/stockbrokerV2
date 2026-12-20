export const meta = {
  name: 'policy-skeptic',
  description: 'Review UI and lib files against the AGENTS.md policy, then have a skeptic try to refute each finding',
  phases: [{ title: 'Review', detail: 'policy-reviewer agent per file' }, { title: 'Refute', detail: 'one skeptic per finding' }],
}

const FILES = ['index.html', 'src/lib/csv.js', 'src/lib/formatting.js', 'src/lib/i18n.js', 'src/lib/refresh.js']

const REVIEW_SCHEMA = {
  type: 'object',
  properties: {
    file: { type: 'string' },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          line: { type: 'number' },
          text: { type: 'string' },
          rule: { type: 'string' },
        },
        required: ['line', 'text', 'rule'],
      },
    },
  },
  required: ['file', 'findings'],
}

const VERDICT_SCHEMA = {
  type: 'object',
  properties: {
    verdict: { enum: ['confirmed', 'refuted'] },
    reason: { type: 'string' },
  },
  required: ['verdict', 'reason'],
}

const results = await pipeline(
  FILES,
  file =>
    agent(
      `Act as the policy-reviewer defined in .claude/agents/policy-reviewer.md and check ${file} against its rules only. Read-only: use Read, Grep and Glob. Return each finding with its line number and the rule it breaks. Also report every CSS colour keyword used as a colour value (for example transparent, inherit, currentColor) as a finding under rule 4, so that the skeptic can judge it; do not decide those yourself. Return an empty findings array if there are none.`,
      { label: `review:${file}`, phase: 'Review', schema: REVIEW_SCHEMA }
    ),
  (review, file) =>
    review.findings.length === 0
      ? { file, findings: [], verdicts: [] }
      : parallel(
          review.findings.map(f => () =>
            agent(
              `Try to refute this policy finding in ${file}: ${JSON.stringify(f)}. Read the line and the rule in AGENTS.md. Refute it only if the flagged text is not an actual violation (for example a CSS keyword rather than a colour value). Otherwise confirm it. Read-only.`,
              { label: `refute:${file}:${f.line}`, phase: 'Refute', schema: VERDICT_SCHEMA }
            )
          )
        ).then(verdicts => ({ file, findings: review.findings, verdicts }))
)

return results.filter(Boolean)
