import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const policies = await readFile(new URL('../src/content/pages/policies.mdoc', import.meta.url), 'utf8');

test('policies direct enquiries to the admin address', () => {
	assert.doesNotMatch(policies, /info@ministryofinspiration\.org/);
	assert.match(policies, /mailto:admin@ministryofinspiration\.org/);
});
