import test from 'node:test';
import assert from 'node:assert/strict';
import { swatchTextColor } from '../src/utils/color.js';

test('swatches keep their existing light/dark text choice', () => {
  const cases = [
    ['#000000', '#ffffff'],
    ['#FFFFFF', '#000000'],
    ['#ff0000', '#000000'],
    ['#00FF00', '#000000'],
    ['#0000ff', '#ffffff'],
    ['#006E43', '#ffffff'],
    ['#FFCD00', '#000000'],
    ['#231F20', '#ffffff'],
  ];

  for (const [background, expected] of cases) {
    assert.equal(swatchTextColor(background), expected, background);
  }
});

test('swatches retain the contrast threshold at adjacent gray values', () => {
  assert.equal(swatchTextColor('#757575'), '#ffffff');
  assert.equal(swatchTextColor('#767676'), '#000000');
});
