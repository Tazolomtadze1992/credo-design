import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = file => readFileSync(file, 'utf8');
const json = name => JSON.parse(read(`content/${name}.json`));
const css = read('system/tokens.css').replace(/\/\*.*?\*\//gs, '');

function declarations(selector) {
  const found = {};
  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
    if (!selectors.split(',').some(part => part.trim() === selector)) continue;
    for (const [, name, value] of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) found[name] = value.trim();
  }
  return found;
}
const tokens = declarations(':root');

test('every documented colour has the same value in the stylesheet', () => {
  for (const color of json('colors')) {
    assert.equal(tokens[color.name], color.value, color.name);
  }
});

test('spacing, radius, shadow and gradient values match the stylesheet', () => {
  for (const token of [...json('spacing'), ...json('radius'), ...json('shadows'), ...json('gradients').styles]) {
    assert.equal(tokens[token.name], token.value, token.name);
  }
});

test('component, template and recipe styles only use tokens that exist', () => {
  for (const file of ['components', 'templates', 'recipes']) {
    const used = [...read(`system/${file}.css`).matchAll(/var\(--([\w-]+)/g)].map(match => match[1]);
    assert.deepEqual([...new Set(used)].filter(name => !(name in tokens)), [], file);
  }
});

test('the system has no dark theme: the Credo app has none', () => {
  for (const file of ['tokens', 'components', 'templates', 'recipes']) {
    assert.doesNotMatch(read(`system/${file}.css`), /data-theme|prefers-color-scheme/, file);
  }
});
