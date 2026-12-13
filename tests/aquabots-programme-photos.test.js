import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const page = await readFile(new URL('../src/pages/programmes/aquabots.astro', import.meta.url), 'utf8');

test('Aquabots page renders Keystatic programme photos in an accessible gallery', () => {
	assert.match(page, /data\.images\?\.length > 0/);
	assert.match(page, /data\.images\.map\(\(image, index\)/);
	assert.match(page, /<img\s+src={image}/);
	assert.match(page, /alt={`NZAquaBots students taking part in programme activities, photo \$\{index \+ 1\}`}/);
	assert.match(page, /class="programme-gallery-grid"/);
});
