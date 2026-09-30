#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export const phases = ['discover', 'specify', 'clarify', 'design', 'tasks', 'analyze', 'implement', 'verify'];
export const featureFolders = ['001-customers-requests', '002-quotes-follow-up', '003-quote-validity'];
const sources = ['discovery.md', 'specification.md', 'clarifications.md', 'design.md', 'tasks.md'];
const sharedSources = ['.specs/constitution.md', 'docs/contract.md', 'frontend/DESIGN.md'];
const sealPattern = /^Artefatos revisados:.*$/gm;
const references = (text, prefix) => [...new Set(text.match(new RegExp(`\\b${prefix}-\\d{3}\\b`, 'g')) ?? [])];
const read = (dir, file) => existsSync(join(dir, file)) ? readFileSync(join(dir, file), 'utf8') : '';

function section(text, title) {
  const heading = `## ${title}`;
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const index = lines.findIndex(line => line.trim() === heading);
  if (index === -1) return '';
  const rest = lines.slice(index + 1);
  const end = rest.findIndex(line => /^#{1,2} /.test(line));
  return (end === -1 ? rest : rest.slice(0, end)).join('\n').trim();
}

function definitions(text, prefix, fail, name) {
  const pattern = new RegExp(`^\\s*(?:[-*]\\s+)?(?:\\[[ xX]\\]\\s+)?(${prefix}-\\d{3})\\s+(.+)$`);
  const found = new Map();
  for (const line of text.split('\n')) {
    const match = line.match(pattern);
    if (!match) continue;
    if (found.has(match[1])) fail(`${name}: ID duplicado ${match[1]}.`);
    found.set(match[1], match[2]);
  }
  return found;
}

// Completion marks are progress, not changes to the approved task definition.
function normalize(text, file) {
  const normalized = text.replace(/\r\n/g, '\n').trim();
  return file === 'tasks.md'
    ? normalized.replace(/^(\s*[-*]\s+)\[[ xX]\]\s+(?=T-\d{3}\b)/gm, '$1')
    : normalized;
}

export function artifactDigest(dir, root = '.') {
  const hash = createHash('sha256');
  for (const file of sources) hash.update(JSON.stringify([file, normalize(read(dir, file), file)]));
  for (const file of sharedSources) hash.update(JSON.stringify([file, normalize(read(root, file), file)]));
  return hash.digest('hex');
}

export function verifyFeature(dir, stage = 'spec', root = '.', { requireSeal = true } = {}) {
  const phase = { inputs: 'tasks', spec: 'analyze', increment: 'verify' }[stage] ?? stage;
  const until = phases.indexOf(phase);
  if (until === -1) return [`Fase inválida: ${stage}.`];
  const errors = [];
  const fail = message => errors.push(message);
  for (const file of sharedSources) {
    if (!read(root, file).trim()) fail(`Falta ${file}.`);
  }
  const need = (name, headings) => {
    const text = read(dir, name);
    if (!text.trim()) fail(`Falta ${dir}/${name}.`);
    for (const heading of headings) {
      if (!section(text, heading)) fail(`${name}: falta conteúdo na seção "${heading}".`);
    }
    if (/\[(?:PREENCHER|TODO|TBD)\b[^\]]*\]/i.test(text)) fail(`${name}: contém marcadores não preenchidos.`);
    return text;
  };
  const checkRefs = (text, prefix, known, name) => {
    for (const id of references(text, prefix)) {
      if (!known.has(id)) fail(`${name}: referência inexistente ${id}.`);
    }
  };
  const cover = (text, known, name) => {
    for (const id of known.keys()) {
      if (!references(text, 'REQ').includes(id)) fail(`${name}: não cobre ${id}.`);
    }
  };

  need('discovery.md', ['Contexto', 'Perguntas de negócio', 'Perguntas técnicas', 'Fora de escopo']);
  if (until < 1) return errors;
  const spec = need('specification.md', ['Requisitos', 'Critérios de aceite']);
  const reqs = definitions(section(spec, 'Requisitos'), 'REQ', fail, 'specification.md');
  const acs = definitions(section(spec, 'Critérios de aceite'), 'AC', fail, 'specification.md');
  if (reqs.size < 3 || acs.size < 3) fail('specification.md: registre três REQ-NNN e três AC-NNN distintos, no mínimo.');
  for (const [id, text] of reqs) {
    if (!/^(?:(?:Quando|Se|Enquanto|Onde)\b.+?,\s*)?o sistema deve\s+\S/i.test(text)) {
      fail(`${id}: use EARS, por exemplo "Quando ..., o sistema deve ...".`);
    }
  }
  for (const [id, text] of acs) {
    if (!references(text, 'REQ').length) fail(`${id}: falta vínculo REQ-NNN.`);
    if (!/\bDad[oa]s?\b.+\bQuando\b.+\bEntão\b.+/i.test(text)) fail(`${id}: use Dado/Quando/Então com exemplos.`);
  }
  checkRefs(spec, 'REQ', reqs, 'specification.md');
  checkRefs(spec, 'AC', acs, 'specification.md');
  cover([...acs.values()].join('\n'), reqs, 'Critérios de aceite');
  if (until < 2) return errors;
  const clar = need('clarifications.md', ['Decisões', 'Perguntas abertas']);
  if (!references(section(clar, 'Decisões'), 'DEC').length) fail('clarifications.md: falta DEC-NNN.');
  if (/\[ABERTA\]/i.test(clar)) fail('clarifications.md: há perguntas [ABERTA].');
  if (!/^Revisão humana:[ \t]*\S[^\r\n]*$/m.test(clar)) fail('clarifications.md: falta a linha Revisão humana.');
  if (until < 3) return errors;
  const design = need('design.md', ['Arquitetura', 'Contratos', 'Componentes de UI', 'Rastreabilidade']);
  checkRefs(design, 'REQ', reqs, 'design.md');
  checkRefs(design, 'AC', acs, 'design.md');
  cover(section(design, 'Rastreabilidade'), reqs, 'design.md');
  if (until < 4) return errors;
  const taskText = need('tasks.md', ['Tarefas']);
  const tasks = definitions(section(taskText, 'Tarefas'), 'T', fail, 'tasks.md');
  if (tasks.size < 3) fail('tasks.md: registre três T-NNN distintos, no mínimo.');
  for (const [id, text] of tasks) {
    if (!references(text, 'REQ').length) fail(`${id}: falta vínculo REQ-NNN.`);
    if (!/verificação:\s*\S/i.test(text)) fail(`${id}: falta verificação executável ou observável.`);
  }
  checkRefs(taskText, 'REQ', reqs, 'tasks.md');
  checkRefs(taskText, 'AC', acs, 'tasks.md');
  for (const [name, text] of [['specification.md', spec], ['design.md', design], ['tasks.md', taskText]]) {
    checkRefs(text, 'T', tasks, name);
  }
  cover([...tasks.values()].join('\n'), reqs, 'tasks.md');
  if (until < 5) return errors;

  const analysis = need('analysis.md', ['Cobertura', 'Riscos e contradições']);
  const coverage = section(analysis, 'Cobertura');
  checkRefs(analysis, 'REQ', reqs, 'analysis.md');
  checkRefs(analysis, 'AC', acs, 'analysis.md');
  checkRefs(analysis, 'T', tasks, 'analysis.md');
  for (const id of reqs.keys()) {
    const rows = coverage.split('\n').filter(row => references(row, 'REQ').includes(id));
    if (!rows.some(row =>
      references(row, 'AC').some(ac => references(acs.get(ac) ?? '', 'REQ').includes(id)) &&
      references(row, 'T').some(task => references(tasks.get(task) ?? '', 'REQ').includes(id))
    )) fail(`analysis.md: falta cobertura coerente REQ → AC → T para ${id}.`);
  }
  const decisions = analysis.match(/^Decisão:[^\r\n]*$/gm) ?? [];
  if (decisions.length !== 1 || decisions[0].trim() !== 'Decisão: APPROVE') {
    fail('analysis.md: apenas uma Decisão: APPROVE libera a implementação.');
  }
  if (requireSeal && ((analysis.match(sealPattern) ?? []).length !== 1 ||
      analysis.match(/^Artefatos revisados: ([a-f0-9]{64})$/m)?.[1] !== artifactDigest(dir, root))) {
    fail('analysis.md: revisão ausente ou desatualizada. Revise os artefatos e execute --seal após APPROVE.');
  }
  if (until < 7) return errors;
  const verification = need('verification.md', ['Evidências', 'Comandos executados', 'Revisão humana']);
  const evidence = section(verification, 'Evidências');
  checkRefs(evidence, 'AC', acs, 'verification.md');
  for (const id of acs.keys()) {
    if (!evidence.split('\n').some(line => references(line, 'AC').includes(id) && /→.+→.+/.test(line))) {
      fail(`verification.md: falta evidência para ${id} (critério → teste → resultado).`);
    }
  }
  return errors;
}

export function sealAnalysis(dir, root = '.') {
  const errors = verifyFeature(dir, 'spec', root, { requireSeal: false });
  if (errors.length) return errors;
  const text = read(dir, 'analysis.md').replace(sealPattern, '').trim();
  writeFileSync(join(dir, 'analysis.md'), `${text}\n\nArtefatos revisados: ${artifactDigest(dir, root)}\n`);
  return [];
}

export function verifyStep(step, root = '.') {
  if (!Number.isInteger(step) || step < 1 || step > 6) return ['Etapa deve ser um inteiro entre 1 e 6.'];
  const lastFeature = Math.floor((step - 1) / 2);
  const errors = featureFolders.slice(0, lastFeature + 1).flatMap((folder, index) =>
    verifyFeature(join(root, '.specs', folder), step === 1 && index === 0 ? 'spec' : 'increment', root));
  if (step === 6) {
    const delivery = read(join(root, 'docs'), 'delivery.md');
    if (/\[(?:PREENCHER|TODO|TBD)\b[^\]]*\]/i.test(delivery)) errors.push('docs/delivery.md: há marcadores não preenchidos.');
    for (const title of ['Cenário', 'Critérios', 'Resultado', 'Limitações', 'Revisões e integrações']) {
      if (!section(delivery, title)) errors.push(`docs/delivery.md: falta conteúdo na seção "${title}".`);
    }
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const stepMode = args[0] === '--step';
  const sealing = args[1] === '--seal';
  const valid = stepMode
    ? args.length === 2 && /^[1-6]$/.test(args[1])
    : args[0] && !args[0].startsWith('--') &&
      (args.length === 1 || (sealing && args.length === 2) ||
       (args.length === 3 && args[1] === '--stage' && [...phases, 'inputs', 'spec', 'increment'].includes(args[2])));
  if (!valid) {
    console.error('Uso: npm run verify:specs -- <pasta> [--stage <fase|inputs|spec|increment> | --seal], ou --step <1–6>.');
    process.exitCode = 2;
  } else {
    const errors = stepMode ? verifyStep(Number(args[1])) : sealing
      ? sealAnalysis(args[0]) : verifyFeature(args[0], args[2] ?? 'spec');
    for (const error of errors) console.error(`::error::${error}`);
    if (!errors.length) console.log(sealing ? 'Revisão dos artefatos registrada; isso não substitui aprovação humana.' : 'Estrutura e rastreabilidade verificadas; isso não atesta qualidade de negócio.');
    process.exitCode = errors.length ? 1 : 0;
  }
}
