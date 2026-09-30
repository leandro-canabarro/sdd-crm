import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const names = ['start-exercise', 'spec', 'customers', 'quotes', 'follow-up', 'validity', 'delivery'];
const branches = ['clientes-solicitacoes', 'orcamentos-acompanhamento', 'validade-orcamentos'];
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const workflow = step => read(`.github/workflows/${step}-${names[step]}.yml`);
const lesson = step => read(`.github/steps/${step}-${step === 0 ? 'setup' : names[step]}.md`);

// These are source-level invariants, not a simulation of GitHub Actions.
function job(source, name) {
  const body = source.split(new RegExp(`^  ${name}:\\n`, 'm'))[1];
  assert.ok(body, `Missing job: ${name}`);
  return body.split(/^  [\w-]+:\n/m)[0];
}

test('starter checks finish before the first lesson is published', () => {
  const source = workflow(0);
  const checks = job(source, 'check_starter');
  for (const command of ['npm ci', 'npm run check', 'npm run test:e2e']) {
    assert.ok(checks.includes(command), command);
  }
  assert.match(checks, /WORKSHOP_STEP: "0"/);
  assert.match(job(source, 'post_setup_content'), /file: \.github\/steps\/0-setup\.md/);
  assert.match(job(source, 'post_next_step_content'), /needs: \[start_exercise, post_setup_content, check_starter\]/);
  assert.match(job(source, 'post_next_step_content'), /file: \.github\/steps\/1-spec\.md/);
});

test('each stage uses its cumulative artifact gate and makes check failures blocking', () => {
  for (let step = 1; step <= 6; step++) {
    const source = workflow(step);
    const checks = job(source, 'check_step_work');
    assert.match(checks, new RegExp(`node scripts/verify-specs\\.mjs --step ${step}\\b`));
    for (const id of ['spec', 'node', 'dependencies', 'types', 'unit', 'build']) {
      assert.ok(checks.includes(`steps.${id}.outcome != 'success'`), `Step ${step}: ${id}`);
    }
    assert.match(checks, /run: exit 1/);
    assert.doesNotMatch(source, /--stage delivery/);
    assert.match(lesson(step), new RegExp(`<!-- nexo:lesson:${step} -->`));
    if (step >= 2) {
      assert.match(checks, new RegExp(`WORKSHOP_STEP: "${step}"`));
      assert.match(checks, /run: npm run test:acceptance/);
      assert.match(checks, /run: npm run test:e2e/);
      for (const id of ['browser', 'api', 'e2e']) {
        assert.ok(checks.includes(`steps.${id}.outcome != 'success'`), `Step ${step}: ${id}`);
      }
    }
  }
});

test('push stages cover all paths and the correct block branch', () => {
  for (const step of [1, 3, 5]) {
    const source = workflow(step);
    assert.match(source, /^  push:/m);
    assert.ok(source.includes(`branches: [feature/${branches[(step - 1) / 2]}]`));
    assert.match(source, /paths: \['\*\*'\]/);
  }
});

test('new blocks wait for a validated merge, including the final merge commit', () => {
  for (const step of [2, 4, 6]) {
    const source = workflow(step);
    assert.match(source, /types: \[opened, synchronize, reopened, edited, closed\]/);
    assert.ok(source.includes(`github.event.pull_request.head.ref == 'feature/${branches[step / 2 - 1]}'`));
    assert.match(source, /github\.event\.action != 'closed' \|\| github\.event\.pull_request\.merged == true/);
    assert.match(job(source, 'check_step_work'), /github\.event\.pull_request\.merge_commit_sha/);
    const publish = job(source, step === 6 ? 'post_review_content' : 'post_next_step_content');
    assert.match(publish, /needs: \[find_exercise, check_step_work\]/);
    assert.match(publish, /if: github\.event\.action == 'closed' && github\.event\.pull_request\.merged == true/);
  }
});

test('PR metadata edits skip expensive validation without replacing its required check', () => {
  for (const step of [2, 4, 6]) {
    const source = workflow(step);
    assert.match(source, /types: \[opened, synchronize, reopened, edited, closed\]/);
    assert.match(job(source, 'find_exercise'),
      /\(github\.event\.action != 'edited' \|\| github\.event\.changes\.base\.ref != null\)/);
    assert.ok(job(source, 'check_step_work').includes(
      `name: \${{ github.event.action == 'edited' && github.event.changes.base.ref == null && 'Metadados da etapa ${step}' || 'Validar etapa ${step}' }}`));
  }
});

test('lesson publication is guarded and enables the next workflow before disabling the current one', () => {
  for (let step = 1; step <= 5; step++) {
    const publish = job(workflow(step), 'post_next_step_content');
    assert.match(publish, /needs: \[find_exercise, check_step_work\]/);
    assert.ok(publish.includes(`<!-- nexo:lesson:${step + 1} -->`));
    assert.ok(publish.includes(`<!-- nexo:lesson:${step === 5 ? 'review' : step + 2} -->`));
    assert.ok(publish.includes(`file: .github/steps/${step + 1}-${names[step + 1]}.md`));
    assert.match(publish, /steps\.lesson\.outputs\.comment-id == '' && steps\.later\.outputs\.comment-id == ''/);
    const enable = publish.indexOf(`gh workflow enable "Step ${step + 1}"`);
    const active = publish.indexOf(' = active');
    const disable = publish.indexOf(`gh workflow disable "Step ${step}"`);
    assert.ok(enable !== -1 && enable < active && active < disable);
  }
});

test('only step 6 invokes exercise completion', () => {
  for (let step = 0; step < 6; step++) {
    assert.doesNotMatch(workflow(step), /finish-exercise\.yml|^  finish_exercise:/m);
  }
  assert.match(job(workflow(6), 'finish_exercise'), /needs: \[find_exercise, post_review_content\]/);
  assert.match(job(workflow(6), 'finish_exercise'), /finish-exercise\.yml/);
});

test('participant materials do not expose training schedules or duration estimates', () => {
  const paths = [
    'README.md', '.specs/constitution.md', '.github/copilot-instructions.md',
    'frontend/PRODUCT.md', 'frontend/DESIGN.md', 'docs/brief.md', 'docs/contract.md',
    ...(existsSync(new URL('../docs/delivery.md', import.meta.url)) ? ['docs/delivery.md'] : []),
    ...readdirSync(new URL('../.github/steps/', import.meta.url)).filter(name => name.endsWith('.md'))
      .map(name => `.github/steps/${name}`),
    ...readdirSync(new URL('../frontend/src/', import.meta.url), { recursive: true })
      .filter(name => name.endsWith('.tsx')).map(name => `frontend/src/${name}`)
  ];
  for (const path of paths) {
    const text = read(path);
    assert.doesNotMatch(text, /^\|\s*\d+:\d{2}\s*[–-]\s*\d+:\d{2}\s*\|/m, path);
    assert.doesNotMatch(text, /^\*\*Tempo(?: desta etapa)?:/mi, path);
    for (const paragraph of text.split(/\n\s*\n/)) {
      if (/\b(?:treinamento|workshop|etapas?|sessão|atividade|exercício|cronograma|orçamento de trabalho)\b/iu.test(paragraph)) {
        assert.doesNotMatch(paragraph, /\b\d+\s*(?:horas?|minutos?|h)\b|\b\d+[- ]hours?\b/iu, path);
      }
    }
  }
});

test('each lesson offers scoped help in the journey issue instead of a separate blocker issue', () => {
  for (let step = 0; step <= 6; step++) {
    assert.match(lesson(step), /<summary>Se houver bloqueio<\/summary>/);
    assert.match(lesson(step), /(?:nesta|mesma)\s+issue/);
  }
  assert.equal(existsSync(new URL('../.github/ISSUE_TEMPLATE/blocker.yml', import.meta.url)), false);
});

test('the final verification skill prepares delivery before checking its required sections', () => {
  const skill = read('.github/skills/sdd-verify/SKILL.md');
  const prepare = skill.indexOf('create or update `docs/delivery.md`');
  const verify = skill.indexOf('Run `npm run verify:specs -- --step N`');
  assert.ok(prepare >= 0 && verify > prepare);
  assert.match(skill, /On step 6 only/);
  assert.match(skill, /pending until they exist/);
});
