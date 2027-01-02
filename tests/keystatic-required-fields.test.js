import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { registerHooks } from 'node:module';
import test from 'node:test';

// Load the real CMS and content schemas outside Astro.
const astroContentStub = `data:text/javascript,${encodeURIComponent(
	`export { z } from '${import.meta.resolve('astro/zod')}'; export const defineCollection = (config) => config;`,
)}`;
registerHooks({
	resolve(specifier, context, nextResolve) {
		if (specifier === 'astro:content') return { url: astroContentStub, shortCircuit: true };
		return nextResolve(specifier, context);
	},
	load(url, context, nextLoad) {
		const result = nextLoad(url, context);
		if (!url.endsWith('/keystatic.config.ts')) return result;
		return { ...result, source: String(result.source).replaceAll('import.meta.env', '({})') };
	},
});

const { default: cms } = await import('../keystatic.config.ts');
const { collections } = await import('../src/content.config.ts');

function accepts(field, value) {
	try {
		field.validate(value);
		return true;
	} catch {
		return false;
	}
}

// What an editor leaves behind by clearing a field, or undefined if it always holds a value.
function blankValue(field) {
	if (field.formKind === 'content') return undefined;
	if (field.formKind === 'slug') {
		// Plain text fields use this form kind too. Real slug fields name the file, so they are never
		// blank, and they reject a plain string.
		try {
			field.serialize('');
			return typeof field.defaultValue() === 'string' ? '' : undefined;
		} catch {
			return undefined;
		}
	}
	const initial = field.defaultValue();
	return initial === null ? null : undefined;
}

function unwrap(schema) {
	let current = schema;
	while (typeof current?.unwrap === 'function' && !current.element) current = current.unwrap();
	return current;
}

// Lists fields that Keystatic saves when blank but the site build then rejects.
function findMismatches(field, schema, path) {
	if (!schema) return [];
	if (field.kind === 'object') {
		const { shape } = unwrap(schema);
		return Object.entries(field.fields).flatMap(([key, child]) => findMismatches(child, shape[key], `${path}.${key}`));
	}
	if (field.kind === 'array') return findMismatches(field.element, unwrap(schema).element, `${path}[]`);
	const blank = blankValue(field);
	if (blank === undefined || !accepts(field, blank)) return [];
	const { value } = field.serialize(blank, {});
	return schema.safeParse(value).success ? [] : [path];
}

const entries = [...Object.entries(cms.collections), ...Object.entries(cms.singletons)];

test('Keystatic rejects blanks in every field the site build requires', () => {
	const mismatches = entries.flatMap(([name, { schema }]) => {
		assert.ok(collections[name], `No content schema for ${name}`);
		return findMismatches({ kind: 'object', fields: schema }, collections[name].schema, name);
	});
	assert.deepEqual(mismatches, []);
});

test('Keystatic blocks the blanks that broke the homepage', () => {
	assert.equal(accepts(cms.singletons.home.schema.upcomingTitle, ''), false);
	assert.equal(accepts(cms.singletons.home.schema.sponsorsDescription, ''), false);
	assert.equal(accepts(cms.singletons.home.schema.upcomingTitle, 'Workshop'), true);
});

// Lists existing blanks that would stop an editor saving an entry.
function findBlanks(field, value, path) {
	if (field.kind === 'object') {
		return Object.entries(field.fields).flatMap(([key, child]) => findBlanks(child, value?.[key], `${path}.${key}`));
	}
	if (field.kind === 'array') return (value ?? []).flatMap((item, index) => findBlanks(field.element, item, `${path}[${index}]`));
	if (value !== undefined && value !== null && value !== '') return [];
	const blank = blankValue(field);
	return blank === undefined || accepts(field, blank) ? [] : [path];
}

test('existing JSON content can still be saved in Keystatic', async () => {
	const blanks = [];
	for (const [name, { path, schema, slugField }] of entries) {
		const files = path.endsWith('/*')
			? (await readdir(new URL(`../${path.slice(0, -1)}`, import.meta.url))).map((file) => path.slice(0, -1) + file)
			: [`${path}.json`];
		const fields = Object.fromEntries(Object.entries(schema).filter(([key, field]) => key !== slugField && field.formKind !== 'content'));
		for (const file of files.filter((candidate) => candidate.endsWith('.json') && name !== 'about')) {
			const data = JSON.parse(await readFile(new URL(`../${file}`, import.meta.url), 'utf8'));
			blanks.push(...findBlanks({ kind: 'object', fields }, data, file));
		}
	}
	assert.deepEqual(blanks, []);
});
