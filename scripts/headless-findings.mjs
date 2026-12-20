#!/usr/bin/env node
// Headless, read-only audit whose answer is data: a JSON schema validates the
// findings, the script reads that object and exits 0 clean, 1 with findings,
// 2 when the run was cut short or failed.
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          file: { type: 'string' },
          line: { type: 'integer' },
          rule: { type: 'string' },
          message: { type: 'string' },
        },
        required: ['file', 'line', 'rule', 'message'],
      },
    },
  },
  required: ['findings'],
};

const DEFAULT_PROMPT =
  'Audit this repo against AGENTS.md. Return every policy violation as a finding ' +
  'with its file, line, the rule it breaks and a one-sentence message. ' +
  'Return an empty findings array if there are none.';

export function interpret(envelope) {
  if (envelope.structured_output && Array.isArray(envelope.structured_output.findings)) {
    return { status: envelope.structured_output.findings.length ? 'findings' : 'clean', findings: envelope.structured_output.findings };
  }
  const reason = envelope.subtype && envelope.subtype !== 'success' ? envelope.subtype : envelope.terminal_reason;
  const detail = envelope.result ? `: ${String(envelope.result).slice(0, 200)}` : '';
  return { status: 'incomplete', reason: reason ?? 'no structured output', detail };
}

function parseArgs(argv) {
  const args = { prompt: DEFAULT_PROMPT, maxTurns: 15, maxBudgetUsd: 1.0 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--prompt') args.prompt = argv[++i];
    else if (a === '--max-turns') args.maxTurns = Number(argv[++i]);
    else if (a === '--max-budget-usd') args.maxBudgetUsd = Number(argv[++i]);
  }
  return args;
}

function runClaude({ prompt, maxTurns, maxBudgetUsd }) {
  const cliArgs = [
    '-p', prompt,
    '--tools', 'Read,Grep,Glob',
    '--disallowedTools', 'Edit', 'Write', 'NotebookEdit', 'Bash',
    '--permission-mode', 'dontAsk',
    '--setting-sources', 'project,local',
    '--disable-slash-commands',
    '--strict-mcp-config', '--mcp-config', '{"mcpServers":{}}',
    '--json-schema', JSON.stringify(SCHEMA),
    '--max-turns', String(maxTurns),
    '--max-budget-usd', String(maxBudgetUsd),
    '--output-format', 'json',
  ];
  try {
    return execFileSync('claude', cliArgs, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
  } catch (err) {
    if (err.stdout) return err.stdout;
    throw err;
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const envelope = JSON.parse(runClaude(args));
  const verdict = interpret(envelope);

  if (verdict.status === 'incomplete') {
    console.error(`headless-findings: run cut short or failed (${verdict.reason})${verdict.detail}`);
    process.exit(2);
  }
  for (const f of verdict.findings) {
    console.log(`${f.file}:${f.line}  [${f.rule}] ${f.message}`);
  }
  if (verdict.status === 'findings') {
    console.error(`headless-findings: ${verdict.findings.length} finding(s)`);
    process.exit(1);
  }
  console.log('headless-findings: clean');
  process.exit(0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
