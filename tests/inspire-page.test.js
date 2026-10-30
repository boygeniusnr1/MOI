import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const page = await readFile(new URL('../src/pages/events/inspire-2026.astro', import.meta.url), 'utf8');
const event = JSON.parse(await readFile(new URL('../src/content/events/inspire-2026.json', import.meta.url), 'utf8'));

test('INSPIRE page uses its event image as the festival hero visual', () => {
	assert.match(page, /const heroImage = data\.image \|\| data\.images\?\.\[0\]/);
	assert.match(page, /class="hero-art"/);
	assert.match(page, /fetchpriority="high"/);
	assert.equal(event.images[0], '/event-images/inspire-2026/images/0.jpg');
});

test('INSPIRE page uses its own orange accent without changing the site palette', () => {
	assert.match(page, /main\s*\{[^}]*--primary:\s*#FD5317/s);
	assert.match(page, /--on-primary:\s*#171c1f/);
});

test('INSPIRE page uses a light orange tint instead of the shared yellow for highlights', () => {
	assert.match(page, /--inspire-accent-light:\s*#ffd4c5/);
	assert.match(page, /var\(--inspire-accent-light\)/);
	assert.doesNotMatch(page, /var\(--secondary\)/);
	assert.match(page, /\.event-aside\s*\{[^}]*background:\s*var\(--surface-container-lowest\)/s);
});

test('INSPIRE page gives workshop days and section headings a stronger hierarchy', () => {
	assert.match(page, /\.content-section:nth-child\(2\)\s*\{[^}]*grid-template-columns:\s*repeat\(2,/s);
	assert.match(page, /\.content-section:nth-child\(2\)\s+:global\(strong\)\s*\{[^}]*font-size:\s*clamp\(/s);
	assert.match(page, /\.workshop-highlights h2\s*\{[^}]*font-size:\s*clamp\(/s);
});

test('INSPIRE page keeps the event date, venue, cost, and action links easy to find', () => {
	assert.match(page, /<dt>When<\/dt>/);
	assert.match(page, /<dt>Where<\/dt>/);
	assert.match(page, /<dt>Cost<\/dt>/);
	assert.match(page, /href={keyInfo\.bookingsUrl}/);
	assert.match(page, /href={keyInfo\.scheduleUrl}/);
	assert.equal(event.heroSubtitle, 'Two days of hands-on discovery for curious minds aged 8-13.');
	assert.equal(event.keyInfo.when, '4-5 September 2026');
	assert.equal(event.keyInfo.bookingsLabel, 'Book tickets');
	assert.equal(event.keyInfo.scheduleLabel, 'View schedule');
});
