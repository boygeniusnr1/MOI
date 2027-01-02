import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const homepage = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
const keystaticConfig = await readFile(new URL('../keystatic.config.ts', import.meta.url), 'utf8');
const contentConfig = await readFile(new URL('../src/content.config.ts', import.meta.url), 'utf8');
const home = JSON.parse(await readFile(new URL('../src/content/pages/home.json', import.meta.url), 'utf8'));
const site = JSON.parse(await readFile(new URL('../src/content/pages/site.json', import.meta.url), 'utf8'));

test('homepage-specific content belongs to the Homepage singleton', () => {
	assert.equal(site.home, undefined);
	assert.equal(home.upcomingTitle, 'Intro to Robocup Jr workshop');
	assert.equal(home.upcomingDescription, 'Join us for FREE in-school sessions');
	assert.deepEqual(home.upcomingHighlights, []);
	assert.equal(home.upcomingLinkUrl, 'mailto:samantha@ministryofinspiration.org');
	assert.match(keystaticConfig, /home: singleton\([\s\S]*?upcomingLinkUrl: requiredText\(\{ label: 'Register Now Link URL' \}\)/);
	assert.doesNotMatch(keystaticConfig, /Home Supporting Content/);
	assert.match(contentConfig, /const home = defineCollection\([\s\S]*?upcomingLinkUrl: z\.string\(\)/);
	assert.doesNotMatch(contentConfig, /home: z\.object\(/);
});

test('blank Keystatic text fields on the homepage do not break the build', () => {
	assert.match(contentConfig, /upcomingLabel: z\.string\(\)\.optional\(\)/);
	assert.match(contentConfig, /sponsorsDescription: z\.string\(\)\.optional\(\)/);
});

test('homepage content and the register button use the Homepage singleton', () => {
	assert.match(homepage, /const homeContent = home\?\.data/);
	assert.match(homepage, /homeContent\?\.upcomingTitle/);
	assert.match(homepage, /href=\{homeContent\?\.upcomingLinkUrl \|\| '\/events\/inspire-2026'\}/);
	assert.doesNotMatch(homepage, /siteContent/);
});
