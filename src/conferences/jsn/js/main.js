// Conference-specific code for jsn, bundled by webpack and loaded with `defer`,
// so the DOM is ready by the time it runs.

import '../../../components/main/typewriter';

// ===== Hero background video ==================================================
// The file comes from the CMS via data-video-src, with the bundled one as fallback.

(function heroVideo() {
	const container = document.querySelector('.js-hero-video');
	if (!container || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	const src = container.dataset.videoSrc || 'video/hero.mp4';
	const insert = () =>
		container.insertAdjacentHTML(
			'afterbegin',
			`<video muted autoplay loop playsinline>
				<source src="${src}" type="video/mp4" />
			</video>`
		);

	// idle time comes right after the first paint, unlike window.load
	if ('requestIdleCallback' in window) {
		requestIdleCallback(insert, { timeout: 3000 });
	} else {
		addEventListener('load', insert);
	}
})();
