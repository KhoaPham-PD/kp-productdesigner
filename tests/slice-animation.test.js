import { setImmediate } from 'node:timers';
import test from 'node:test';
import assert from 'node:assert/strict';
import { animateSlices } from '../src/components/transitions/slice-animation.js';
import { slicePresets } from '../src/components/transitions/slice-transition.js';

function setup(preset, covering) {
  const pending = [];
  let complete = 0;
  const slices = Array.from({ length: preset.count }, () => ({
    style: {},
    animate(keyframes, options) {
      const animation = {
        keyframes, options, cancelled: false,
        finished: new Promise(resolve => pending.push(resolve)),
        cancel() { animation.cancelled = true; },
      };
      this.animation = animation;
      return animation;
    },
  }));
  const handle = animateSlices(slices, preset, covering, () => complete++);
  return { slices, handle, get complete() { return complete; }, async resolve() {
    pending.forEach(resolve => resolve());
    await new Promise(resolve => setImmediate(resolve));
  } };
}

test('native animation waits for the final staggered slice and releases finished animation objects', async () => {
  const run = setup(slicePresets.project, true);
  assert.equal(run.complete, 0);
  assert.equal(run.slices[0].animation.options.easing, 'cubic-bezier(0.42, 0, 1, 1)');
  assert.equal(run.slices[4].animation.options.delay, 140);
  assert.equal(run.slices[0].animation.keyframes[0].transform, 'translate3d(-100%, 0, 0)');
  await run.resolve();
  assert.equal(run.complete, 1);
  assert.ok(run.slices.every(slice => slice.animation.cancelled));
  assert.ok(run.slices.every(slice => slice.style.transform === 'translate3d(0%, 0, 0)'));
});

test('Back reveals toward the bottom and cancelled animations never complete navigation', async () => {
  const run = setup(slicePresets.back, false);
  assert.equal(run.slices[8].animation.options.delay, 280);
  assert.equal(run.slices[0].animation.options.easing, 'cubic-bezier(0, 0, 0.58, 1)');
  assert.equal(run.slices[0].animation.keyframes[1].transform, 'translate3d(0, 100%, 0)');
  run.handle.kill();
  await run.resolve();
  assert.equal(run.complete, 0);
  assert.ok(run.slices.every(slice => slice.animation.cancelled));
});
