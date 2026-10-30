import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const footer = await readFile(new URL('../src/components/Footer.astro', import.meta.url), 'utf8');

test('footer uses the full logo, left-aligned at mobile and desktop sizes', () => {
	assert.match(footer, /import footerLogo from '\.\.\/assets\/MOI-Logo-Blue\.svg'/);
	assert.match(footer, /<img src={footerLogo\.src}[^>]*class="logo-img"/);
	assert.doesNotMatch(footer, /MOI-Blue\.svg|logo-mobile-img/);
	assert.match(footer, /\.logo-link\s*\{\s*display:\s*block;\s*width:\s*fit-content;\s*text-align:\s*left;/);
	assert.match(footer, /\.logo-img\s*\{\s*height:\s*40px;\s*width:\s*auto;\s*display:\s*block;/);
	assert.match(footer, /@media \(max-width: 1024px\)\s*\{\s*\.logo-img\s*\{\s*height:\s*36px;/);
});
