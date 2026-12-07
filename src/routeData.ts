// Route middleware: tweaks the data Starlight hands each page before it renders.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

type TocItem = { text: string; children: TocItem[] };

// The Python API pages head each section "<kbd>function</kbd> `name`", which "On this page" flattens to
// plain text ("function name"). The kind stays, abbreviated, so the panel remains short.
const KINDS: Record<string, string> = { module: 'mod', class: 'cls', function: 'fn', method: 'meth' };
const abbreviateKind = (items: TocItem[]) => {
	for (const item of items) {
		item.text = item.text.replace(/^(module|class|function|method) /, (_, kind) => `${KINDS[kind]} `);
		abbreviateKind(item.children);
	}
};

export const onRequest = defineRouteMiddleware((context) => {
	const { entry, toc } = context.locals.starlightRoute;
	if (entry.id.startsWith('maya/api/') && toc) abbreviateKind(toc.items);
});
