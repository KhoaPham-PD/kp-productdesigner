import test from 'node:test';
import assert from 'node:assert/strict';
import { driveMenuTimeline } from '../src/pages/home/hooks/menu-transition.js';

function timelineAt(time, reversed = false) {
  const calls = [];
  const tl = {
    calls,
    time: () => time, duration: () => 1.6, reversed: () => reversed,
    timeScale(value) { calls.push(['speed', value]); return tl; },
    play() { calls.push(['play']); return tl; },
    reverse() { calls.push(['reverse']); return tl; },
    restart() { calls.push(['restart']); return tl; },
    tweenTo(target) { calls.push(['seek', target]); return { target }; },
  };
  return tl;
}

test('closing halfway through entrance reverses immediately at faster speed', () => {
  const timeline = timelineAt(0.3);
  driveMenuTimeline(timeline, false, 0.85);
  assert.deepEqual(timeline.calls, [['speed', 1.5], ['reverse']]);
});

test('closing the fully open menu plays the separate falling exit', () => {
  const timeline = timelineAt(0.85);
  driveMenuTimeline(timeline, false, 0.85);
  assert.deepEqual(timeline.calls, [['speed', 1], ['play']]);
});

test('reopening during exit returns continuously to the open pause', () => {
  const timeline = timelineAt(1.1);
  const seek = driveMenuTimeline(timeline, true, 0.85);
  assert.deepEqual(timeline.calls, [['seek', 0.85]]);
  assert.equal(seek.target, 0.85);
});

test('reopening after a full exit restarts and interrupting a reverse resumes enter', () => {
  const closed = timelineAt(1.6);
  driveMenuTimeline(closed, true, 0.85);
  assert.deepEqual(closed.calls, [['speed', 1], ['restart']]);
  const reversing = timelineAt(0.25, true);
  driveMenuTimeline(reversing, true, 0.85);
  assert.deepEqual(reversing.calls, [['speed', 1], ['play']]);
});
