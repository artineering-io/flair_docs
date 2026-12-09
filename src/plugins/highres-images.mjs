// Sizes the screenshots in <figure class="aio-ui-highres"> from their pixel size, so they show at the scale they were captured at.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const PUBLIC = fileURLToPath(new URL('../../public', import.meta.url));

// The screenshots were captured at a 175% display scale. 1.5 is tuned by eye: it shows them a bit larger than 1/1.75.
const CAPTURE_SCALE = 1.5;

// A figure in a Markdown page is raw HTML, so the plugin reads its <img> tags as text.
const FIGURE = /<figure\b[^>]*\baio-ui-highres\b[^>]*>[\s\S]*?<\/figure>/g;
const IMG = /<img\b(?![^>]*\bwidth=)[^>]*?\bsrc="(\/media\/[^"]+)"[^>]*?(\s*\/?>)/g;

async function sized(html) {
	const replacements = [];
	for (const match of html.matchAll(IMG)) {
		const file = `${PUBLIC}${match[1]}`;
		// Without the file, or with a Git LFS pointer in its place, the image keeps the CSS max-width alone.
		if (!existsSync(file) || readFileSync(file).subarray(0, 7).toString() === 'version') continue;
		const { width, height } = await sharp(file).metadata();
		const size = ` width="${Math.round(width / CAPTURE_SCALE)}" height="${Math.round(height / CAPTURE_SCALE)}"`;
		replacements.push([match.index + match[0].length - match[2].length, size]);
	}
	// Inserting from the end keeps the earlier positions valid.
	for (const [at, size] of replacements.reverse()) html = html.slice(0, at) + size + html.slice(at);
	return html;
}

export const highresImages = {
	name: 'flair-highres-images',
	async raw(node) {
		if (!node.value.includes('aio-ui-highres')) return;
		let value = node.value;
		for (const figure of [...value.matchAll(FIGURE)].reverse()) {
			value = value.slice(0, figure.index) + (await sized(figure[0])) + value.slice(figure.index + figure[0].length);
		}
		return { type: 'raw', value };
	},
};
