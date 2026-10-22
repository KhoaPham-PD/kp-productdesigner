import test from 'node:test';
import assert from 'node:assert/strict';
import { createCareerHover } from '../src/pages/home/hooks/career-hover.js';

test('switching row 3 to row 4 is immediate without an intermediate close', () => {
  const changes = [];
  const hover = createCareerHover(company => changes.push(company));
  hover.select('Antoree');
  assert.deepEqual(changes, ['Antoree']);
  hover.select('Alta Media');
  assert.deepEqual(changes, ['Antoree', 'Alta Media']);
  hover.select(null);
  assert.deepEqual(changes, ['Antoree', 'Alta Media', null]);
});

test('rapid reversals are accepted and movement within a row does not restart animation', () => {
  const changes = [];
  const hover = createCareerHover(company => changes.push(company));
  for (const company of ['Antoree', 'Alta Media', 'Alta Media', 'Antoree', 'Alta Media']) hover.select(company);
  assert.deepEqual(changes, ['Antoree', 'Alta Media', 'Antoree', 'Alta Media']);
  hover.dispose();
  hover.select(null);
  assert.equal(changes.length, 4);
});
