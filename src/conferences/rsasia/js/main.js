import '../../../components/main/typewriter';

(function () {
	const heroVideoWrapper = document.querySelector('.js-hero-video');

	function heroVideoplay(heroVideoWrapper) {
		if (heroVideoWrapper) {
			heroVideoWrapper.insertAdjacentHTML(
				'afterbegin',
				`<video preload="auto" muted autoplay loop playsinline>
					<source src="video/hero.mp4?v8" type="video/mp4" />
				</video>`
			);
		}
	}

	window.addEventListener('load', function () {
		heroVideoplay(heroVideoWrapper);
	});
})();
