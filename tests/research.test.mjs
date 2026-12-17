import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { loadResearch, renderAll } from '../scripts/research-md.mjs';

// The research library, copied from credo-motion. One source of truth, content/research/*.json, rendered at /research and as docs/research/*.md.
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const researchList = JSON.parse(read('content/research/list.json'));
const { sources, synthesis } = loadResearch();
const FITS = ['match', 'partly', 'gap', 'conflict', 'n/a'];
const words = text => text.trim().split(/\s+/).length;

test('every source in the list has its data, and every data file is listed', () => {
  const files = readdirSync(new URL('../content/research/', import.meta.url)).filter(name => name.endsWith('.json') && !['synthesis.json', 'list.json'].includes(name)).map(name => name.replace('.json', ''));
  assert.deepEqual([...files].sort(), researchList.map(item => item.slug).sort());
});

for (const source of sources) {
  test(`${source.slug}: findings are complete, linked and short where a human reads them`, () => {
    assert.ok(source.findings.length >= 15, 'a real study, not a stub');
    const ids = new Set(), topics = new Set(source.topics.map(topic => topic.id));
    for (const item of source.findings) {
      assert.ok(!ids.has(item.id), `unique id ${item.id}`); ids.add(item.id);
      assert.ok(topics.has(item.topic), `${item.id}: topic ${item.topic} exists`);
      assert.ok(FITS.includes(item.credo?.fit), `${item.id}: fit`);
      assert.ok(item.sources?.length && item.sources.every(url => /^https?:\/\//.test(url)), `${item.id}: linked to its page`);
      assert.ok(words(item.human) <= 30, `${item.id}: the human line stays one line (${words(item.human)} words)`);
      assert.ok(words(item.title) <= 10, `${item.id}: short title`);
      assert.ok(item.agent.length > item.human.length, `${item.id}: the agent text is the full one`);
    }
    const key = source.findings.filter(item => item.key).length;
    assert.ok(key >= 3 && key <= 10, `${key} key findings: the main ones, not all`);
    for (const proposal of source.proposals) for (const id of proposal.findings ?? []) assert.ok(ids.has(id), `proposal cites ${id}`);
  });
}

test('the ten proposals and the big ideas cite findings that exist', () => {
  assert.equal(synthesis.proposals.length, 10);
  for (const ref of [...synthesis.proposals, ...synthesis.themes].flatMap(item => item.findings)) {
    const [slug, id] = ref.split('/');
    assert.ok(sources.find(source => source.slug === slug)?.findings.some(item => item.id === id), `${ref} exists`);
  }
});

test('the Markdown for agents is current (run npm run research)', () => {
  for (const [path, text] of renderAll()) assert.equal(read(path), text, path);
});
