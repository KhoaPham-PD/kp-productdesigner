import test from 'node:test';
import assert from 'node:assert/strict';
import { createSliceTransition, slicePresets } from '../src/components/transitions/slice-transition.js';

function setup() {
  const calls = [];
  let covered, revealed;
  const animation = { kill: () => calls.push('kill') };
  const transition = createSliceTransition({
    cover(preset, done) { calls.push(['cover', preset]); covered = done; return animation; },
    commit(to) { calls.push(['navigate', to]); },
    uncover(done) { calls.push('uncover'); revealed = done; return animation; },
    finish(focus) { calls.push(['finish', focus]); },
  });
  return { calls, transition, covered: () => covered(), revealed: () => revealed() };
}

test('opening a card waits for full coverage and the destination mount; repeated clicks are ignored', () => {
  const run = setup();
  assert.equal(run.transition.start('/cms', 'project'), true);
  assert.equal(run.transition.start('/pepsi', 'project'), false);
  assert.deepEqual(run.calls, [['cover', 'project']]);
  run.covered();
  assert.deepEqual(run.calls.at(-1), ['navigate', '/cms']);
  run.transition.mounted('/cms');
  assert.equal(run.calls.at(-1), 'uncover');
  run.revealed();
  assert.deepEqual(run.calls.at(-1), ['finish', true]);
  assert.equal(run.transition.start('/#career-journey', 'back'), true);
});

test('Back keeps the Career Journey hash through the covered navigation', () => {
  const run = setup();
  run.transition.start('/#career-journey', 'back');
  run.covered();
  assert.deepEqual(run.calls.at(-1), ['navigate', '/#career-journey']);
  run.transition.mounted('/#career-journey');
  run.revealed();
  assert.deepEqual(run.calls.at(-1), ['finish', true]);
  assert.deepEqual(slicePresets.back, { count: 9, axis: 'yPercent', outside: 100, orientation: 'vertical' });
  assert.deepEqual(slicePresets.project, { count: 5, axis: 'xPercent', outside: -100, orientation: 'horizontal' });
});

test('an external navigation cancels coverage and cannot later commit the stale destination', () => {
  const run = setup();
  run.transition.start('/cms', 'project');
  run.transition.mounted('/pepsi');
  run.covered();
  assert.deepEqual(run.calls, [['cover', 'project'], 'kill', ['finish', false]]);
  assert.equal(run.transition.start('/cms', 'project'), true);
});

test('cancelling during reveal clears the overlay without a late focus change', () => {
  const run = setup();
  run.transition.start('/cms', 'project');
  run.covered();
  run.transition.mounted('/cms');
  run.transition.cancel();
  run.revealed();
  assert.deepEqual(run.calls.slice(-2), ['kill', ['finish', false]]);
});
