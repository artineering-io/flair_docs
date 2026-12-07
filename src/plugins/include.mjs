// <Include file="maya/effects/ao" /> pastes a partial from src/partials/ into a page, and a dev server hook reloads such pages.
import { readdirSync, readFileSync, utimesSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const PARTIALS = fileURLToPath(new URL('../partials/', import.meta.url));
const DOCS = fileURLToPath(new URL('../content/docs/', import.meta.url));

export const include = {
	name: 'flair-include',
	mdxJsxFlowElement(node, ctx) {
		if (node.name !== 'Include') return;
		const file = node.attributes.find((attribute) => attribute.name === 'file')?.value;
		if (!file) throw new Error('<Include> needs a file="..." attribute.');
		// Splicing the partial's text lets the page's own parser read it, so its headings are the
		// page's headings and reach "On this page", which an imported component's headings do not.
		// The partial has to be read as MDX in an MDX page, since it can hold the same HTML and components.
		return {
			raw: readFileSync(`${PARTIALS}${file}.md`, 'utf-8'),
			mdxExpressions: ctx.sourceFormat === 'mdx',
		};
	},
};

export const reloadIncludingPages = {
	name: 'flair-include-reload',
	hooks: {
		'astro:server:setup': ({ server }) => {
			// The plugin reads partials itself, so Astro doesn't know a page depends on one and a
			// partial edit would leave the page stale until the page file changes. Touching the pages
			// that include it makes Astro rebuild them, which is what saving them would do.
			server.watcher.on('change', (changed) => {
				const relative = path.relative(PARTIALS, changed);
				if (relative.startsWith('..') || path.isAbsolute(relative)) return;
				const partial = relative.replace(/\\/g, '/').replace(/\.md$/, '');
				const now = new Date();
				for (const page of readdirSync(DOCS, { recursive: true })) {
					if (!page.endsWith('.mdx')) continue;
					const file = path.join(DOCS, page);
					if (readFileSync(file, 'utf-8').includes(`<Include file="${partial}"`)) utimesSync(file, now, now);
				}
			});
		},
	},
};
