import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { hrefOf, movedPages } from '../content/moves.mjs';
import config from '../next.config.mjs';

const read = file => readFileSync(file, 'utf8');
const json = name => JSON.parse(read(`content/${name}.json`));
const plan = json('component-plan');
const names = json('components').map(component => component.name);
const stays = old => ['ready', 'change'].includes(plan[old].status);
const kept = Object.keys(plan).filter(stays);
const gone = Object.keys(plan).filter(old => !stays(old));
const index = read('system/index.ts');
/** Built wholly from other components, so it has no styles of its own. */
const unstyled = ['TransactionRow'];
const exported = name => new RegExp(`\\{ ${name},`).test(index);

test('the record holds the 57 originals, and 35 of them are today’s components', () => {
  assert.equal(Object.keys(plan).length, 57);
  assert.equal(names.length, 35);
  assert.deepEqual(kept.map(old => plan[old].name ?? old).sort(), [...names].sort());
});

test('each of them has its file, export, demo and styles', () => {
  const css = read('system/components.css');
  const demos = read('demos/index.ts');
  for (const name of names) {
    assert.ok(existsSync(`system/components/${name}.tsx`), `${name} file`);
    assert.ok(exported(name), `${name} export`);
    assert.ok(existsSync(`demos/${name}.tsx`) && demos.includes(`  ${name},`), `${name} demo`);
    assert.ok(unstyled.includes(name) || css.includes(`/* ${name}`), `${name} section in components.css`);
  }
  assert.deepEqual(readdirSync('system/components').map(file => file.replace('.tsx', '')).sort(), [...names, 'Icon'].sort());
  assert.deepEqual(readdirSync('demos').filter(file => file.endsWith('.tsx')).map(file => file.replace('.tsx', '')).sort(), [...names].sort());
});

test('old names are gone from the code', () => {
  const left = Object.keys(plan).filter(old => !names.includes(old));
  for (const old of left) {
    assert.ok(!exported(old), `${old} is still exported`);
    assert.ok(!existsSync(`system/components/${old}.tsx`), `${old} still has a file`);
    assert.ok(!existsSync(`demos/${old}.tsx`), `${old} still has a demo`);
  }
});

test('every old name has a destination', () => {
  for (const old of gone) {
    const entry = plan[old];
    assert.ok(entry.note, `${old} says what happened`);
    if (entry.status === 'merge') assert.ok(names.includes(entry.into), `${old} merged into ${entry.into}`);
    if (entry.status === 'recipe') {
      assert.ok(existsSync(`demos/recipes/${entry.recipe}.tsx`), `${old} has its recipe`);
      for (const part of entry.uses) assert.ok(names.includes(part), `${old} uses ${part}`);
    }
  }
  assert.deepEqual(gone.filter(old => plan[old].status === 'retired'), ['Dropdown', 'DropdownRow', 'Tooltip']);
});

test('ready means nothing is left', () => {
  for (const old of kept) {
    assert.equal(plan[old].status === 'change', Boolean(plan[old].left), `${old}: status and "left" disagree`);
  }
});

test('every page that moved redirects to a page that exists', async () => {
  const redirects = await config.redirects();
  const pages = new Set(['/components/', '/components/recipes/', ...names.map(hrefOf)]);
  const moved = Object.keys(plan).filter(old => !names.includes(old));
  assert.equal(redirects.length, moved.length);
  for (const old of moved) {
    const redirect = redirects.find(item => item.source === hrefOf(old));
    assert.ok(redirect, `${old} redirects`);
    assert.ok(pages.has(redirect.destination.split('#')[0]), `${old} leads to ${redirect.destination}`);
    assert.ok(!pages.has(redirect.source), `${old}'s old address is free`);
  }
  assert.deepEqual(redirects.map(item => [item.source, item.destination]), movedPages(plan));
});

test('each guideline says where it came from', () => {
  for (const { name, guidelines } of json('components'))
    for (const { text, from } of guidelines)
      assert.ok(text && ['original', 'user', 'proposed', 'note'].includes(from), `${name}: ${text}`);
});
