// Click a Mermaid diagram to see it full size over the page; click again or press Escape to close.
// Wide diagrams shrink to the text column, so their labels get too small to read. The diagram is
// enlarged in place rather than copied, so it keeps its styles from content.css.
(() => {
	const selector = '.sl-markdown-content pre.mermaid';
	let open = null;

	const close = () => {
		if (!open) return;
		const { pre, svg, style, scrollY } = open;
		open = null;
		pre.classList.remove('is-zoomed');
		if (style === null) svg.removeAttribute('style');
		else svg.setAttribute('style', style);
		document.documentElement.style.overflow = '';
		window.scrollTo({ top: scrollY, behavior: 'instant' });
	};

	const enlarge = (pre) => {
		const svg = pre.querySelector('svg');
		if (!svg) return;
		open = { pre, svg, style: svg.getAttribute('style'), scrollY: window.scrollY };
		// The viewBox holds the size Mermaid drew the diagram at
		svg.style.width = `${svg.viewBox.baseVal.width}px`;
		svg.style.maxWidth = 'none';
		pre.classList.add('is-zoomed');
		document.documentElement.style.overflow = 'hidden';
	};

	const toggle = (pre) => (open ? close() : enlarge(pre));

	for (const pre of document.querySelectorAll(selector)) pre.tabIndex = 0;

	document.addEventListener('click', (event) => {
		const pre = event.target.closest(selector);
		if (pre) toggle(pre);
	});

	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape') close();
		else if (event.key === 'Enter' && event.target.matches?.(selector)) toggle(event.target);
	});
})();
