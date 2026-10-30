import test from 'node:test';
import assert from 'node:assert/strict';
import { isLineReady } from '../src/pages/home/hooks/line-reveal.js';

test('a line touching the viewport edge does not start prematurely', () => {
  assert.equal(isLineReady({ isIntersecting: true, intersectionRatio: 0.01 }, false), false);
  assert.equal(isLineReady({ isIntersecting: true, intersectionRatio: 0.34 }, false), false);
  assert.equal(isLineReady({ isIntersecting: true, intersectionRatio: 0.35 }, false), true);
});

test('menu coverage delays visible text until the entire menu exit finishes', () => {
  const visible = { isIntersecting: true, intersectionRatio: 1 };
  assert.equal(isLineReady(visible, true), false);
  assert.equal(isLineReady(visible, false), true);
});

test('offscreen lines stay pending when the menu closes', () => {
  assert.equal(isLineReady({ isIntersecting: false, intersectionRatio: 0 }, false), false);
});
