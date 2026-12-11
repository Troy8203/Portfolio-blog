export function mountPlayback(video: HTMLVideoElement, signal: AbortSignal) {
	const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
	let visible = false;

	function updatePlayback() {
		if (visible && !reducedMotion.matches && !document.hidden) {
			video.play().catch(() => {});
		} else {
			video.pause();
		}
	}

	const observer = new IntersectionObserver(entries => {
		for (const entry of entries) visible = entry.isIntersecting;
		updatePlayback();
	}, { threshold: .2 });

	observer.observe(video);
	document.addEventListener("visibilitychange", updatePlayback, { signal });
	reducedMotion.addEventListener("change", updatePlayback, { signal });
	signal.addEventListener("abort", () => {
		observer.disconnect();
		video.pause();
	});
}
