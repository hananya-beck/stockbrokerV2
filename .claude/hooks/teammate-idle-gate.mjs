#!/usr/bin/env node
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';

// A check that can never pass would keep a teammate working forever, so after
// this many consecutive red attempts the teammate is let go and the audit says so.
const MAX_CONSECUTIVE_BLOCKS = 5;

const input = JSON.parse(readFileSync(0, 'utf8'));
const cwd = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
const teammate = input.teammate_name ?? input.teammate ?? input.agent_name ?? input.name ?? 'unknown';

const logDir = join(cwd, 'logs');
const logFile = join(logDir, 'agent-audit.jsonl');
const counterFile = join(logDir, 'teammate-idle-blocks.json');
mkdirSync(logDir, { recursive: true });

const readCounters = () => (existsSync(counterFile) ? JSON.parse(readFileSync(counterFile, 'utf8')) : {});
const writeCounters = counters => writeFileSync(counterFile, JSON.stringify(counters));
const audit = (decision, extra = {}) => appendFileSync(logFile, `${JSON.stringify({
  ts: new Date().toISOString(),
  event: 'TeammateIdle',
  teammate,
  decision,
  ...extra,
})}\n`);

const counters = readCounters();

try {
  execSync('npm run check', { cwd, stdio: 'pipe' });
  delete counters[teammate];
  writeCounters(counters);
  audit('allow');
  process.exit(0);
} catch (err) {
  const blocks = (counters[teammate] ?? 0) + 1;
  if (blocks > MAX_CONSECUTIVE_BLOCKS) {
    delete counters[teammate];
    writeCounters(counters);
    audit('allow-after-limit', { blocks: blocks - 1 });
    process.exit(0);
  }
  counters[teammate] = blocks;
  writeCounters(counters);
  const output = `${err.stdout ?? ''}${err.stderr ?? ''}`.trim();
  audit('block', { blocks });
  console.error(`BLOCKED by teammate-idle-gate: npm run check is red. Fix it before going idle.\n\n${output.slice(-4000)}`);
  process.exit(2);
}
