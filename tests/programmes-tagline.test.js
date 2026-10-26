import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const tagline = 'Inspiring young minds to be curious';
const site = JSON.parse(await readFile(new URL('../src/content/pages/site.json', import.meta.url), 'utf8'));
const programmesPage = await readFile(new URL('../src/pages/programmes.astro', import.meta.url), 'utf8');

test('programmes page uses the current offering tagline', () => {
	assert.equal(site.listings.programmesTitle, tagline);
	assert.ok(programmesPage.includes(`content?.programmesTitle || '${tagline}'`));
});
