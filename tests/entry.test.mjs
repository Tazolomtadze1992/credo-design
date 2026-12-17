import assert from 'node:assert/strict';
import test from 'node:test';
import { cleanAmount } from '../system/lib/cleanAmount.ts';
import { changeCell, fillCode } from '../system/lib/codeEntry.ts';

/** Types a string key by key, the way the field sees it. */
const type = text => [...text].reduce((amount, key) => cleanAmount(amount + key), '');

test('an amount has one dot and two decimals', () => {
  for (const [typed, amount] of [['24.50', '24.50'], ['24,5', '24.5'], ['1.2.3,4', '1.23'], ['1.2,', '1.2'], ['9.999', '9.99'], ['12a3', '123'], ['', '']]) {
    assert.equal(type(typed), amount, `typing ${typed}`);
  }
});

test('pasted thousands keep their value', () => {
  for (const text of ['1,250.00', '1.250,00', '1 250,00', '1,250.00 ₾']) assert.equal(cleanAmount(text), '1250.00', text);
  assert.equal(cleanAmount('1,250'), '1250');
  assert.equal(cleanAmount('1.250.000'), '1250000');
  assert.equal(cleanAmount('16,600.00 ₾'), '16600.00');
});

test('a pasted or autofilled code fills every cell', () => {
  assert.deepEqual(fillCode('', 0, '4821', 4), { code: '4821', focus: 3 });
  assert.deepEqual(fillCode('24', 2, 'კოდი: 48-21', 4), { code: '4821', focus: 3 });
  assert.deepEqual(changeCell('', 0, '4821', 4), { code: '4821', focus: 3 });
  assert.deepEqual(changeCell('4', 0, '4821', 4), { code: '4821', focus: 3 });
  assert.equal(fillCode('24', 0, 'no digits', 4), null);
});

test('a code can be typed, corrected and deleted one digit at a time', () => {
  assert.deepEqual(changeCell('', 0, '4', 4), { code: '4', focus: 1 });
  assert.deepEqual(changeCell('4821', 1, '85', 4), { code: '4521', focus: 2 });
  assert.deepEqual(changeCell('4821', 1, '58', 4), { code: '4521', focus: 2 });
  assert.deepEqual(changeCell('48', 1, '', 4), { code: '4', focus: 1 });
  assert.deepEqual(changeCell('4', 3, '8', 4), { code: '48', focus: 2 });
  assert.equal(changeCell('4', 1, 'a', 4), null);
});
