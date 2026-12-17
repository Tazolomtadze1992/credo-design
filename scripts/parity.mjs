// Compares the built pages with the original site (credo-design.vercel.app, saved 17 Dec 2026 in reference/).
// Run after `npm run build`.
//
// Since the 57 components were cut, component pages are not expected to match:
// - a page that moved (merged, renamed, made a recipe, retired) must have a destination that was built;
// - a page that stayed is listed as changed, which is what we chose.
// Every other page (foundations, changelog) is still compared in full, apart from the sidebar's list of components.
import { existsSync, readFileSync } from 'node:fs';
import { movedPages } from '../content/moves.mjs';
import { comparableNav, normalise, shellOf } from './normalise.mjs';

const json = file => JSON.parse(readFileSync(file, 'utf8'));
const reference = json('reference/pages.json');
const moved = new Map(movedPages(json('content/component-plan.json')));
const fileOf = route => `.next/server/app/${route === '/' ? 'index' : route.replace(/^\/|\/$/g, '')}.html`;

const same = [];
const movedOk = [];
const changed = [];
const lost = [];
const different = [];
for (const [route, original] of Object.entries(reference)) {
  if (moved.has(route)) {
    const destination = moved.get(route);
    (existsSync(fileOf(destination.split('#')[0])) ? movedOk : lost).push(`${route} → ${destination}`);
    continue;
  }
  const expected = comparableNav(original);
  const actual = comparableNav(shellOf(normalise(readFileSync(fileOf(route), 'utf8'))));
  if (actual === expected) same.push(route);
  else if (route.startsWith('/components/')) changed.push(route);
  else {
    let at = 0;
    while (actual[at] === expected[at]) at++;
    different.push({ route, original: expected.slice(Math.max(0, at - 60), at + 120), ours: actual.slice(Math.max(0, at - 60), at + 120) });
  }
}

for (const item of different) console.log(`\n${item.route}\n  original: ${item.original}\n  ours:     ${item.ours}`);
console.log(`\nOther pages: ${same.filter(route => !route.startsWith('/components/')).length} match the original, ${different.length} differ (shown above).`);
console.log(`Component pages: ${movedOk.length} moved, ${changed.length} stayed and changed, ${same.filter(route => route.startsWith('/components/')).length} still match.`);
if (process.argv.includes('--list')) console.log(`\nMoved:\n  ${movedOk.join('\n  ')}\n\nChanged:\n  ${changed.join('\n  ')}`);
if (lost.length) console.log(`\nMoved to a page that was not built:\n  ${lost.join('\n  ')}`);
process.exitCode = different.length || lost.length ? 1 : 0;
