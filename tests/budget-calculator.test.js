import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const window = {};
vm.runInNewContext(readFileSync(new URL('../assets/budget-calculator.js', import.meta.url), 'utf8'), {
  window, document: { querySelectorAll: () => [] },
});
const calc = (perDay, days) => ({ ...window.lasBudgetCalculator.calculate(perDay, days) });

test("owner's example: 15 days at ₹150 per day", () => {
  assert.deepEqual(calc(150, 15), {
    budget: 2250, setup: 1000, extraDays: 8, extraBudget: 1200, fee: 240, charges: 1240, total: 3490,
  });
});

test('7 days or fewer has setup charges only', () => {
  assert.equal(calc(500, 7).charges, 1000);
  assert.equal(calc(500, 7).total, 4500);
  assert.equal(calc(200, 3).fee, 0);
  assert.equal(calc(200, 3).total, 1600);
});

test('30 days charges 20% on 23 days', () => {
  assert.equal(calc(300, 30).fee, 1380);
  assert.equal(calc(300, 30).total, 11380);
});
