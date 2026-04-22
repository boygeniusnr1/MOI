import { c as createGetEntry, a as createGetCollection } from './runtime_BMP6wRZq.mjs';

// astro-head-inject

const liveCollections = {};

const getCollection = createGetCollection({
	liveCollections,
});

const getEntry = createGetEntry({
	liveCollections,
});

export { getCollection as a, getEntry as g };
