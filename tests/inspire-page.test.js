import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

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
	assert.equal(event.keyInfo.when, '4-5 September 2026');
	assert.equal(event.keyInfo.bookingsLabel, 'Book tickets');
	assert.equal(event.keyInfo.scheduleLabel, 'View schedule from 2026');
});

test('INSPIRE page includes 2027 preparation steps and workshop count', () => {
	assert.equal(event.keyInfo.contactEmail, 'annabel@ministryofinspiration.org');
	assert.match(page, /annabel@ministryofinspiration\.org/);
	assert.match(page, /section\.items\?\./);
	assert.match(page, /data\.note\}/);
	assert.match(page, /steps-list/);

	const stepsSection = event.sections.find(section => section.title === 'Steps to INSPIRE');
	assert.ok(stepsSection);
	assert.deepEqual(stepsSection.items, [
		'Save the date - 3-4 September 2027',
		'Join our mailing list and follow us on Facebook and Instagram for notifications',
		'Read the programme descriptions - launched in July',
		'Check the day and session times',
		'Have backup sessions chosen',
		'Set a reminder to register - usually in early August',
		'Create an Eventbrite account',
	]);

	assert.match(event.sections.find(section => section.title === 'Why students love it').content, /35 different workshops across 4 time slots/);
	assert.match(page, /\.supervision-note\s*\{[^}]*font-size:/s);
	assert.match(page, /\.workshop-highlights h2\s*\{[^}]*font-size:\s*clamp\(1\.25rem/s);
});

test('INSPIRE page provides an editable 2027 volunteer call to action', () => {
	assert.match(page, /keyInfo\.volunteerDescription/);
	assert.match(page, /Volunteer for 2027/);
	assert.match(page, /mailto:annabel@ministryofinspiration\.org/);
	assert.equal(event.keyInfo.volunteerLabel, 'Volunteer for 2027');
	assert.equal(event.keyInfo.volunteerUrl, 'mailto:annabel@ministryofinspiration.org');
	assert.match(event.keyInfo.volunteerDescription, /deliver and\/or supervise workshops/);
	assert.match(event.keyInfo.volunteerDescription, /help with catering/);
	assert.match(event.keyInfo.volunteerDescription, /navigating site/);
	assert.match(event.keyInfo.volunteerDescription, /general problem solving/);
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
