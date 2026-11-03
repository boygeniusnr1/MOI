import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const shopPage = await readFile(new URL('../src/pages/shop.astro', import.meta.url), 'utf8');

test('product and checkout close buttons use centered SVG icons instead of a misaligned text glyph', () => {
	assert.match(shopPage, /<button class="modal-close"[^>]*>\s*<svg viewBox="0 0 24 24"[^>]*>\s*<path d="M6 6L18 18M18 6L6 18" \/>\s*<\/svg>\s*<\/button>/);
	assert.match(shopPage, /<button class="checkout-modal-close"[^>]*>\s*<svg viewBox="0 0 24 24"[^>]*>\s*<path d="M6 6L18 18M18 6L6 18" \/>\s*<\/svg>\s*<\/button>/);
	assert.match(shopPage, /\.checkout-modal-close svg,\s*\.modal-close svg\s*\{\s*display:\s*block;\s*width:\s*1\.25rem;\s*height:\s*1\.25rem;\s*stroke:\s*currentColor;\s*stroke-width:\s*2\.2;\s*stroke-linecap:\s*round;\s*fill:\s*none;/);
	assert.match(shopPage, /\.checkout-modal-header\s*\{\s*display:\s*flex;\s*align-items:\s*center;/);
});
