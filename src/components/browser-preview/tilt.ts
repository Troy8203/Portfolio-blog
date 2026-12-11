export function mountTilt(stage: HTMLElement, link: HTMLAnchorElement, signal: AbortSignal) {
	const enabled = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
	let pitch = 0, yaw = 0;
	let targetPitch = 0, targetYaw = 0;
	let frame = 0;
	let lastFrame = 0;

	function animate(now: number) {
		// Same easing at 60 Hz and 120 Hz. Stop requesting frames once settled.
		const follow = 1 - Math.exp(-(now - lastFrame) / 245);
		lastFrame = now;
		pitch += (targetPitch - pitch) * follow;
		yaw += (targetYaw - yaw) * follow;
		const moving = Math.abs(targetPitch - pitch) + Math.abs(targetYaw - yaw) > .025;
		if (!moving) {
			pitch = targetPitch;
			yaw = targetYaw;
		}
		link.style.setProperty("--rx", `${pitch.toFixed(3)}deg`);
		link.style.setProperty("--ry", `${yaw.toFixed(3)}deg`);
		frame = moving ? requestAnimationFrame(animate) : 0;
	}

	function start() {
		if (frame) return;
		lastFrame = performance.now();
		frame = requestAnimationFrame(animate);
	}

	function track(event: PointerEvent) {
		if (!enabled.matches || event.pointerType === "touch" || document.activeViewTransition) return;
		if (!event.movementX && !event.movementY) return;
		const bounds = stage.getBoundingClientRect();
		const x = (event.clientX - bounds.left) / bounds.width;
		const y = (event.clientY - bounds.top) / bounds.height;
		targetPitch = (.5 - y) * 5;
		targetYaw = (x - .5) * 6;
		link.style.setProperty("--gx", `${x * 100}%`);
		link.style.setProperty("--gy", `${y * 100}%`);
		link.toggleAttribute("data-tilting", true);
		start();
	}

	function release() {
		if (!link.hasAttribute("data-tilting")) return;
		link.removeAttribute("data-tilting");
		targetPitch = targetYaw = 0;
		start();
	}

	function reset() {
		cancelAnimationFrame(frame);
		frame = pitch = yaw = targetPitch = targetYaw = 0;
		link.removeAttribute("data-tilting");
		for (const prop of ["--rx", "--ry", "--gx", "--gy"]) link.style.removeProperty(prop);
	}

	link.addEventListener("pointerenter", track, { signal });
	link.addEventListener("pointermove", track, { signal });
	link.addEventListener("pointerleave", release, { signal });
	link.addEventListener("pointercancel", release, { signal });
	enabled.addEventListener("change", reset, { signal });
	document.addEventListener("visibilitychange", reset, { signal });
	// Drop the tilt before the browser captures the outgoing shared element.
	window.addEventListener("pageswap", reset, { signal });
	window.addEventListener("pagehide", reset, { signal });
	signal.addEventListener("abort", reset);
}
