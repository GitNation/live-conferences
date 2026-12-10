document.addEventListener('DOMContentLoaded', () => {
	const bubble = document.querySelector('#bubble');

	function startAnimation() {
		bubble.classList.remove('no-animation');
		setTimeout(() => {
			bubble.classList.add('no-animation');
			setTimeout(startAnimation, 10000);
		}, 28000);
	};

	if (bubble) {
		startAnimation();
	}
});
