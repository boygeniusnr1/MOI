import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const footer = await readFile(new URL('../src/components/Footer.astro', import.meta.url), 'utf8');

test('footer mobile logo preserves its intrinsic aspect ratio', () => {
	assert.match(footer, /import footerLogoMobile from '\.\.\/assets\/MOI-Blue\.svg'/);
	assert.match(footer, /\.logo-mobile-img\s*\{\s*display:\s*block;\s*margin:\s*0;\s*height:\s*36px;\s*width:\s*auto;/);
});
