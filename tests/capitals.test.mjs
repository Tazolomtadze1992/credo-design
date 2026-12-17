import assert from 'node:assert/strict';
import test from 'node:test';
import { capitals, spoken } from '../system/lib/capitals.ts';

test('a button label is drawn in Georgian capitals and read out as typed', () => {
  const label = ['გადახდა (', 115, '$)'];
  assert.equal(capitals(label).join(''), 'ᲒᲐᲓᲐᲮᲓᲐ (115$)');
  assert.equal(spoken(label), 'გადახდა (115$)');
});
