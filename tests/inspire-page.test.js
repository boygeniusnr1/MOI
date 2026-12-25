import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parseHighlightContent } from '../src/utils/highlight-content.ts';

const page = await readFile(new URL('../src/pages/events/inspire-2026.astro', import.meta.url), 'utf8');
const eventsPage = await readFile(new URL('../src/pages/events.astro', import.meta.url), 'utf8');
const keystatic = await readFile(new URL('../keystatic.config.ts', import.meta.url), 'utf8');
const eventImageResolver = await readFile(new URL('../src/utils/event-images.ts', import.meta.url), 'utf8');
const event = JSON.parse(await readFile(new URL('../src/content/events/inspire-2026.json', import.meta.url), 'utf8'));

test('INSPIRE hero renders Keystatic event photos as an optimized carousel', () => {
	assert.match(page, /import \{ Image \} from 'astro:assets'/);
	assert.match(page, /const heroImagePaths = data\.images\?\.length \? data\.images : data\.image \? \[data\.image\] : \[\]/);
	assert.match(page, /<Image\s+src={getEventImage\(imagePath\)}/);
	assert.match(page, /data-carousel-slide/);
	assert.match(page, /data-carousel-previous/);
	assert.match(page, /data-carousel-next/);
	assert.match(page, /hero-carousel-controls[\s\S]*<svg viewBox="0 0 24 24"/);
	assert.match(page, /data-carousel-status aria-live="polite"/);
	assert.match(page, /previousSlide\.animate\(/);
	assert.match(page, /nextSlide\.animate\(/);
	assert.match(page, /prefers-reduced-motion: reduce/);
	assert.match(page, /Math\.random\(\) \* 10 - 5/);
	assert.match(page, /--photo-tilt: \$\{photoTilts\[index\]\}deg/);
	assert.match(page, /setTimeout\(\(\) => showSlide\(activeIndex \+ 1\), 10_000\)/);
	assert.match(page, /addEventListener\('mouseenter'/);
	assert.match(page, /addEventListener\('mouseleave'/);
	assert.match(page, /if \(isHovered \|\| hasFocus \|\| document\.hidden/);
	assert.equal(event.images[0], '/event-photos/inspire-2026/images/0.jpg');
	assert.equal(event.images.length, 3);
	assert.equal(event.images[1], '/event-photos/inspire-2026/images/1.jpg');
	assert.equal(event.images[2], '/event-photos/inspire-2026/images/2.jpg');
	assert.match(keystatic, /label: 'Event Photo',\s+directory: 'src\/assets\/event-photos',\s+publicPath: '\/event-photos\/'/);
	assert.match(eventImageResolver, /import\.meta\.glob/);
	assert.match(eventImageResolver, /src\/assets\/event-photos/);
	assert.match(eventsPage, /<Image src={getEventImage\(event\.data\.image\)}/);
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
	// Dates are edited in Keystatic, so check they agree with each other rather than pinning a year.
	const [year] = event.title.match(/\d{4}/);
	assert.ok(event.date.includes(year), `date "${event.date}" should be in ${year}`);
	assert.ok(event.keyInfo.when.includes(year), `when "${event.keyInfo.when}" should be in ${year}`);
	assert.equal(event.keyInfo.bookingsLabel, 'Book tickets');
	assert.equal(event.keyInfo.scheduleLabel, 'View schedule from 2026');
});

test('INSPIRE page supports step lists and includes the workshop count', () => {
	assert.equal(event.keyInfo.contactEmail, 'annabel@ministryofinspiration.org');
	assert.match(page, /annabel@ministryofinspiration\.org/);
	assert.match(page, /section\.items\?\./);
	assert.match(page, /data\.note\}/);
	assert.match(page, /steps-list/);

	assert.match(event.sections.find(section => section.title === 'A celebration of curiosity').content, /35 different sessions over 4 time slots/);
	assert.match(page, /\.supervision-note\s*\{[^}]*font-size:/s);
	assert.match(page, /\.workshop-highlights h2\s*\{[^}]*font-size:\s*clamp\(1\.25rem/s);
});

test('INSPIRE page provides an editable 2027 volunteer call to action', () => {
	// The Keystatic fields are optional; the page supplies this copy when they are blank.
	assert.match(page, /keyInfo\.volunteerLabel \|\| 'Volunteer for 2027'/);
	assert.match(page, /keyInfo\.volunteerUrl \|\| 'mailto:annabel@ministryofinspiration\.org'/);
	assert.match(page, /keyInfo\.volunteerDescription \|\| 'Volunteers are needed to deliver and\/or supervise workshops, help with catering, help with navigating site, and general problem solving\.'/);
	assert.match(keystatic, /volunteerLabel: fields\.text/);
	assert.match(keystatic, /volunteerUrl: fields\.text/);
	assert.match(keystatic, /volunteerDescription: fields\.text/);
});

test('INSPIRE page announces that 2026 has ended and supports CMS-managed past photos', () => {
	assert.equal(event.pastEvent.endedTitle, 'INSPIRE Festival 2026 has ended');
	assert.match(page, /\{pastEvent\.endedTitle\}/);
	assert.match(page, /pastPhotos\.length > 0/);
	assert.match(keystatic, /pastEvent: fields\.object/);
	assert.match(keystatic, /label: 'Past Event Photos'/);
});

test('INSPIRE page shows Keystatic highlights as a list', () => {
	assert.match(page, /data\.highlights \?\? \[\]/);
	assert.match(page, /\{highlights\.map\(/);
	assert.match(page, /<ul class="steps-list highlight-list"/);

	for (const { title, content } of event.highlights ?? []) {
		const { paragraphs, items } = parseHighlightContent(content);
		const lineCount = content.split('\n').filter(line => line.trim()).length;
		assert.equal(paragraphs.length + items.length, lineCount, `every line of "${title}" should be shown`);
	}
});

test('highlight content separates list items from paragraphs', () => {
	assert.deepEqual(parseHighlightContent('Before you book:\n\n*One\n* Two\n- Three\r\n• Four\n*'), {
		paragraphs: ['Before you book:'],
		items: ['One', 'Two', 'Three', 'Four'],
	});
	assert.deepEqual(parseHighlightContent('**Bold** text\n*Emphasis* text'), {
		paragraphs: ['**Bold** text', '*Emphasis* text'],
		items: [],
	});
});
