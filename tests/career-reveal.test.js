import test from 'node:test';
import assert from 'node:assert/strict';
import { canRevealCareerRow, careerHeadingLead } from '../src/pages/home/hooks/career-reveal.js';

const visibleRow = { visible: true, covered: false, headingProgress: 0, headingPassed: false };

test('visible company rows wait for the heading lead instead of competing with its first frame', () => {
  assert.equal(canRevealCareerRow(visibleRow), false);
  assert.equal(canRevealCareerRow({ ...visibleRow, headingProgress: careerHeadingLead - 0.01 }), false);
  assert.equal(canRevealCareerRow({ ...visibleRow, headingProgress: careerHeadingLead }), true);
});

test('later rows still wait for their own viewport entry after the heading finishes', () => {
  assert.equal(canRevealCareerRow({ ...visibleRow, visible: false, headingProgress: 1 }), false);
  assert.equal(canRevealCareerRow({ ...visibleRow, headingProgress: 1 }), true);
});

test('fast scrolling past the heading releases visible rows without an artificial delay', () => {
  assert.equal(canRevealCareerRow({ ...visibleRow, headingPassed: true }), true);
});

test('menu coverage always pauses rows, including direct Career navigation', () => {
  assert.equal(canRevealCareerRow({ ...visibleRow, covered: true, headingProgress: 1 }), false);
  assert.equal(canRevealCareerRow({ ...visibleRow, covered: true, headingPassed: true }), false);
});
