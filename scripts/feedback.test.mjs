import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../.github/steps/feedback.md', import.meta.url), 'utf8');

test('every feedback check names its local command and a recovery action', () => {
  const checks = [...source.matchAll(/^\s*(\["[^"\n]+", .*\]),?$/gm)]
    .map(match => JSON.parse(match[1]));
  const commands = {
    spec: 'npm run verify:specs -- --step N',
    node: 'node --version',
    dependencies: 'npm ci',
    types: 'npm run typecheck',
    unit: 'npm test',
    build: 'npm run build',
    browser: 'npx playwright install chromium',
    api: 'WORKSHOP_STEP=N npm run test:acceptance',
    e2e: 'WORKSHOP_STEP=N npm run test:e2e'
  };
  assert.equal(checks.length, Object.keys(commands).length);
  assert.equal(new Set(checks.map(([id]) => id)).size, checks.length);
  for (const [id, label, command, recovery] of checks) {
    assert.ok(label.length > 0);
    assert.equal(command, commands[id], id);
    assert.equal(typeof recovery, 'string', id);
    assert.ok(recovery.trim().length > 0, id);
    for (let step = 1; step <= 6; step++) {
      assert.doesNotMatch(command.replaceAll('N', String(step)), /(?:STEP|step)[= ]N\b/, id);
    }
  }
});

test('feedback scopes recovery to failures and distinguishes cancelled or skipped checks', () => {
  assert.match(source, /if results\[id\]\.outcome == "failure"/);
  assert.match(source, /command \| replace\("N", step_number\)/);
  assert.match(source, /outcome == "cancelled"/);
  assert.match(source, /Interrompido/);
  assert.match(source, /Não executado/);
  assert.match(source, /não equivale a sucesso/);
  assert.match(source, /mesma branch/);
  assert.match(source, /mesmo PR/);
});
