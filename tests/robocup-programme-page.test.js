import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const page = await readFile(new URL('../src/pages/programmes/robocup.astro', import.meta.url), 'utf8');
const keystaticConfig = await readFile(new URL('../keystatic.config.ts', import.meta.url), 'utf8');
const contentConfig = await readFile(new URL('../src/content.config.ts', import.meta.url), 'utf8');
const programme = JSON.parse(await readFile(new URL('../src/content/programmes/robocup.json', import.meta.url), 'utf8'));

test('main RoboCup Jr page renders its copy from the programme content entry', () => {
	assert.match(page, /getEntry\('programmes', 'robocup'\)/);
	assert.match(page, /data\.heroSubtitle \|\| data\.description/);
	assert.match(page, /pageContent\?\.overview\.paragraphs/);
	assert.match(page, /pageContent\?\.overview\.facts/);
	assert.match(page, /pageContent\?\.registrationCard\.links/);
	assert.match(page, /pageContent\?\.competitionCategories\.items/);
});

test('RoboCup Jr page fields are available in Keystatic and match the Astro schema', () => {
	assert.match(keystaticConfig, /pageContent: fields\.object\([\s\S]*?label: 'RoboCup Jr Page Content'/);
	assert.match(keystaticConfig, /label: 'Overview Paragraphs'/);
	assert.match(keystaticConfig, /label: 'Registration Card'/);
	assert.match(keystaticConfig, /label: 'Competition Categories'/);
	assert.match(contentConfig, /pageContent: z\.object\([\s\S]*?competitionCategories: z\.object/);
	assert.equal(programme.heroTitle, 'Robocup Jr');
	assert.equal(programme.pageContent.overview.title, 'Robotics & Coding');
	assert.deepEqual(programme.pageContent.competitionCategories.items.map(({ title }) => title), [
		'Rescue',
		'OnStage',
		'On-line',
		'Soccer (nationals only)',
	]);
});
