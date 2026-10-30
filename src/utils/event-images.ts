import type { ImageMetadata } from 'astro';

const eventImages = import.meta.glob<{ default: ImageMetadata }>(
	'../assets/event-photos/**/*',
	{ eager: true },
);

export function getEventImage(path: string): ImageMetadata {
	const filename = path.replace(/^\/event-photos\//, '');
	const assetPath = `../assets/event-photos/${filename}`;
	const asset = eventImages[assetPath]?.default;

	if (filename === path || !asset) {
		throw new Error(`Event photo "${path}" could not be found in src/assets/event-photos.`);
	}

	return asset;
}
