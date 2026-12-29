import { randomUUID } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { Script } from 'node:vm';

const { positionals, values: options } = parseArgs({
  allowPositionals: true,
  options: { bridge: { type: 'string' }, document: { type: 'boolean' } },
});
if (positionals.length !== 2) {
  throw new Error('Usage: node render-form.mjs <input.json> <output.html> [--bridge <bridge.js>] [--document]');
}
const [inputPath, outputPath] = positionals;

const input = JSON.parse(readFileSync(inputPath, 'utf8'));
const fieldsByStage = new Map([
  ['intake', []],
  ['draft', ['background', 'expected']],
  ['criteria', ['criteria']],
  ['preview', ['repository', 'title', 'body']],
]);
const fields = fieldsByStage.get(input?.stage);
if (!fields) {
  throw new Error('Expected an intake, draft, criteria, or preview stage.');
}

const values = {};
for (const field of fields) {
  const value = input[field];
  if (field === 'criteria') {
    if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
      throw new Error('criteria must be an array of strings.');
    }
  } else if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${field} must be a nonempty string.`);
  }
  values[field] = value;
}
const optionalField = { intake: 'description', draft: 'reproduction' }[input.stage];
if (optionalField) {
  const value = input[optionalField] ?? '';
  if (typeof value !== 'string') {
    throw new Error(`${optionalField} must be a string.`);
  }
  values[optionalField] = value;
}

if (input.stage === 'preview') {
  const labels = input.labels ?? [];
  if (!Array.isArray(labels) || labels.some((item) => typeof item !== 'string' || !item.trim())) {
    throw new Error('labels must be an array of nonempty strings.');
  }
  values.labels = labels;
}

const viewId = `issue-form-${randomUUID()}`;
const escapedConfig = JSON.stringify({ viewId, stage: input.stage, values })
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

const bridgeSource = options.bridge ? readFileSync(options.bridge, 'utf8') : 'return {};';
if (/<\/script(?=[\t\n\f\r />])/i.test(bridgeSource)) {
  throw new Error('The bridge must not contain an HTML script closing tag.');
}
if (options.bridge) {
  new Script(`(async function () {\n${bridgeSource}\n})`, { filename: options.bridge });
}

const template = readFileSync(new URL('../assets/issue-form.html', import.meta.url), 'utf8');
const replacements = { CONFIG: escapedConfig, BRIDGE: bridgeSource };
const fragment = template.replaceAll('__ISSUE_FORM_ID__', viewId)
  .replace(/__ISSUE_FORM_(CONFIG|BRIDGE)__/g, (_, key) => replacements[key]);
let output = fragment;
if (options.document) {
  const page = readFileSync(new URL('../assets/issue-page.html', import.meta.url), 'utf8');
  output = page.replace('__ISSUE_FORM_FRAGMENT__', () => fragment);
}
writeFileSync(outputPath, output, 'utf8');
console.log(viewId);
