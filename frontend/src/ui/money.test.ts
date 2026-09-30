import assert from 'node:assert/strict';
import test from 'node:test';
import { formatMoney } from './index.js';

test('formats integer cents exactly, including the safe-integer boundary', () => {
  for (const [cents, expected] of [
    [0, 'R$ 0,00'], [1, 'R$ 0,01'], [99, 'R$ 0,99'], [100, 'R$ 1,00'],
    [125050, 'R$ 1.250,50'], [Number.MAX_SAFE_INTEGER, 'R$ 90.071.992.547.409,91'],
    [-1, '-R$ 0,01'], [-99, '-R$ 0,99'], [-100, '-R$ 1,00'],
    [-Number.MAX_SAFE_INTEGER, '-R$ 90.071.992.547.409,91'], [-0, '-R$ 0,00']
  ] as const) {
    assert.equal(formatMoney(cents).replace(/\u00a0/g, ' '), expected);
  }
});

test('rejects fractional, non-finite, and unsafe cents explicitly', () => {
  for (const cents of [0.5, NaN, Infinity, -Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => formatMoney(cents), /inteiro seguro/);
  }
});
