import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveImageUrl } from '../src/utils/image-assets.js';

test('prefers the converted WebP in the same folder', () => {
  const images = { 'screens/login.png': '/login.png', 'screens/login.webp': '/login.webp' };
  assert.equal(resolveImageUrl(images, 'screens/login.png'), '/login.webp');
});

test('keeps the original when there is no converted image', () => {
  assert.equal(resolveImageUrl({ 'icons/menu.png': '/menu.png' }, 'icons/menu.png'), '/menu.png');
});

test('handles spaces, uppercase JPEG extensions, and existing WebP identifiers', () => {
  const images = { 'User Flow.webp': '/flow.webp', 'avatar.webp': '/avatar.webp' };
  assert.equal(resolveImageUrl(images, 'User Flow.png'), '/flow.webp');
  assert.equal(resolveImageUrl(images, 'avatar.JPG'), '/avatar.webp');
  assert.equal(resolveImageUrl(images, 'User Flow.webp'), '/flow.webp');
});
