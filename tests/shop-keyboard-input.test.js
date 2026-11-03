import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const shopPage = await readFile(new URL('../src/pages/shop.astro', import.meta.url), 'utf8');

test('shop quantity controls accept direct keyboard entry', () => {
	assert.match(shopPage, /type="text"\s+inputmode="numeric"/);
	assert.match(shopPage, /setQuantityValue\(quantityInput, nextQuantity\)/);
	assert.match(shopPage, /cart-quantity-value/);
});
