// "* item", "- item", "• item" and "*item" are list items; "**bold**" and "*emphasis* text" are not.
const bulletPattern = /^(?:[*•-]\s+|•|\*(?!\*)(?=[^*]*$))/;

/** Splits a Keystatic highlight into intro paragraphs and list items. */
export function parseHighlightContent(content: string): { paragraphs: string[]; items: string[] } {
	const paragraphs: string[] = [];
	const items: string[] = [];

	for (const rawLine of content.split('\n')) {
		const line = rawLine.trim();
		if (!line) continue;

		if (bulletPattern.test(line)) {
			const item = line.replace(bulletPattern, '').trim();
			if (item) items.push(item);
		} else {
			paragraphs.push(line);
		}
	}

	return { paragraphs, items };
}
