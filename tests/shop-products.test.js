import assert from 'node:assert/strict';
import { readdir, readFile, access } from 'node:fs/promises';
import test from 'node:test';

const productsDirectory = new URL('../src/content/products/', import.meta.url);
const shopPage = await readFile(new URL('../src/pages/shop.astro', import.meta.url), 'utf8');
const expectedProducts = [
	['aquabots-regional-team-entry', 'Aquabots Regional Team Entry', 20],
	['replacement-motor-2', 'Replacement single motor', 15],
	['replacement-motor', 'Replacement Single Motor Set', 33],
	['tether-15m-cate-cable', 'Tether (15m catE cable)', 39],
	['aquabots-controller', 'AQUABOTS controller', 55],
	['aquabots-kit-no-battery', 'AQUABOTS Kit (No Battery)', 240],
	['steams-kit-individual', 'STEAMS Kit- Individual box', 85],
	['steams-kit', 'STEAMS KIT – CLASS CRATE – ( 20 Units)', 1300],
];

const products = await Promise.all(
	(await readdir(productsDirectory))
		.filter((fileName) => fileName.endsWith('.json'))
		.map(async (fileName) => JSON.parse(await readFile(new URL(fileName, productsDirectory), 'utf8'))),
);
products.sort((a, b) => a.displayOrder - b.displayOrder);

test('shop catalog matches the original products, names, prices, and order', () => {
	assert.match(
		shopPage,
		/const products = \(await getCollection\('products'\)\)\.sort\(\(a, b\) => a\.data\.displayOrder - b\.data\.displayOrder\);/,
	);
	assert.deepEqual(
		products.map(({ id, name, price }) => [id, name, price]),
		expectedProducts,
	);
});

test('every shop product image points to a file in the public directory', async () => {
	for (const product of products) {
		for (const image of product.images ?? []) {
			await access(new URL(`../public${image}`, import.meta.url));
		}
	}
});
