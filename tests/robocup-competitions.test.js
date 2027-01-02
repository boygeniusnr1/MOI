import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const robocupPage = await readFile(new URL('../src/pages/programmes/robocup.astro', import.meta.url), 'utf8');
const competitionsPage = await readFile(new URL('../src/pages/programmes/robocup/competitions.astro', import.meta.url), 'utf8');
const keystaticConfig = await readFile(new URL('../keystatic.config.ts', import.meta.url), 'utf8');
const contentConfig = await readFile(new URL('../src/content.config.ts', import.meta.url), 'utf8');
const competitionsContent = await readFile(new URL('../src/content/pages/robocup-competitions.json', import.meta.url), 'utf8');
const robocupProgramme = JSON.parse(await readFile(new URL('../src/content/programmes/robocup.json', import.meta.url), 'utf8'));

test('RoboCup Jr competitions button links to the dedicated dates page', () => {
	assert.ok(robocupProgramme.pageContent.registrationCard.links.some(
		({ label, url }) => label === 'Find Competitions' && url === '/programmes/robocup/competitions'
	));
	assert.match(competitionsPage, /getEntry\('robocupCompetitions', 'robocup-competitions'\)/);
	assert.match(competitionsPage, /<h1 class="display-lg">\{pageContent\?\.data\.title/);
	assert.match(competitionsPage, /<p class="body-lg">\{pageContent\?\.data\.description/);
	assert.match(keystaticConfig, /robocupCompetitions: singleton\([\s\S]*?label: 'RoboCup Competitions Page'[\s\S]*?title: requiredText\(\{ label: 'Page Title' \}\)[\s\S]*?description: requiredText\(\{ label: 'Page Description', multiline: true \}\)/);
	assert.match(contentConfig, /const robocupCompetitions = defineCollection\([\s\S]*?title: z\.string\(\),[\s\S]*?description: z\.string\(\)/);
	assert.deepEqual(JSON.parse(competitionsContent), {
		title: 'RoboCup Jr competitions',
		description: '2027 regional and national dates and venues.',
	});
});

test('RoboCup Jr dates table omits the internal details column', () => {
	assert.doesNotMatch(competitionsPage, /Additional details|details:/);
});

test('RoboCup Jr dates page includes each supplied region and its known date', () => {
	for (const region of ['Wellington', 'Christchurch', 'Marlborough', 'Whakatane', 'Rotorua', 'Auckland', 'Northland', 'Nelson/Tasman', 'Online RoboCup', 'Nationals']) {
		assert.ok(competitionsPage.includes(`region: '${region}'`), `Missing region: ${region}`);
	}

	for (const date of ['20 June 2027', '29 May 2027', '19 June 2027', '30 June 2027', '13 June 2027', '24 September 2027']) {
		assert.ok(competitionsPage.includes(`date: '${date}'`), `Missing date: ${date}`);
	}
});
