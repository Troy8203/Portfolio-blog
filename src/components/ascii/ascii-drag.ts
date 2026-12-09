import { createPolygonPrint } from "./ascii-print";

export function mountDraggableArt(stage: HTMLElement, onReorder: (indices: number[]) => void) {
	const svg = stage.querySelector("svg")!;
	const canvas = stage.querySelector("canvas")!;
	const view = svg.viewBox.baseVal;
	const span = Math.min(view.width, view.height);
	const step = span * .08;
	const reduced = matchMedia("(prefers-reduced-motion: reduce)");
	const sides = svg.querySelectorAll<SVGPathElement>("[data-side]");
	const pieces = Array.from(svg.querySelectorAll("polygon"), (element, i) => {
		const box = element.getBBox();
		return {
			element, side: sides[i], index: Number(element.dataset.index),
			cx: box.x + box.width / 2, cy: box.y + box.height / 2,
			x: 0, y: 0, angle: 0, vx: 0, vy: 0, spin: 0,
		};
	});
	type Piece = (typeof pieces)[number];

	if (!pieces.length) return;
	const print = createPolygonPrint(canvas, svg);
	const listeners = new AbortController();
	const { signal } = listeners;
	let brushX = 0, brushY = 0, brushTime = -1000;
	const wake = () => Math.max(0, 1 - (performance.now() - brushTime) / 460);
	const size = new ResizeObserver(() => { print?.resize(); draw(); });
	size.observe(canvas);
	canvas.addEventListener("webglcontextlost", () => { delete stage.dataset.painted; }, { signal });

	function draw() {
		for (const piece of pieces) {
			const matrix = new DOMMatrix()
				.translate(piece.x + piece.cx, piece.y + piece.cy)
				.rotate(piece.angle).translate(-piece.cx, -piece.cy);
			const transform = matrix.toString();
			piece.element.setAttribute("transform", transform);
			piece.side.setAttribute("transform", transform);
		}
		print?.draw(pieces, reduced.matches ? 0 : performance.now(), brushX, brushY, wake());
	}

	let drag: { piece: Piece; id: number; offsetX: number; offsetY: number; time: number; moved: boolean } | null = null;
	let frame = 0;
	let lastFrame = 0;
	function tick(now: number) {
		const dt = Math.min((now - lastFrame) / 1000, 1 / 30);
		lastFrame = now;
		let moving = false;
		for (const piece of pieces) {
			if (piece === drag?.piece) continue;
			// A damped spring brings each released piece back to its exact home pose.
			const damping = Math.exp(-8 * dt);
			piece.vx = (piece.vx - 48 * piece.x * dt) * damping;
			piece.vy = (piece.vy - 48 * piece.y * dt) * damping;
			piece.spin = (piece.spin - 48 * piece.angle * dt) * damping;
			piece.x += piece.vx * dt;
			piece.y += piece.vy * dt;
			piece.angle += piece.spin * dt;
			const sliding = Math.max(Math.abs(piece.x), Math.abs(piece.y), Math.abs(piece.vx), Math.abs(piece.vy)) > span * .0002;
			if (sliding || Math.max(Math.abs(piece.angle), Math.abs(piece.spin)) > .3) {
				moving = true;
			} else {
				piece.x = piece.y = piece.angle = piece.vx = piece.vy = piece.spin = 0;
			}
		}
		draw();
		frame = moving || wake() > 0 ? requestAnimationFrame(tick) : 0;
	}
	function start() {
		if (frame) return;
		lastFrame = performance.now();
		frame = requestAnimationFrame(tick);
	}
	function settle(piece: Piece) {
		if (reduced.matches) {
			piece.x = piece.y = piece.angle = piece.vx = piece.vy = piece.spin = 0;
			draw();
		} else start();
	}
	function pointFor(event: PointerEvent) {
		return new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM()!.inverse());
	}

	for (const piece of pieces) {
		const { element } = piece;
		const grab = (event: PointerEvent) => {
			if (drag || event.button !== 0) return;
			event.preventDefault();
			const point = pointFor(event);
			if (piece !== pieces[pieces.length - 1]) {
				pieces.splice(pieces.indexOf(piece), 1);
				pieces.push(piece);
				onReorder(pieces.map(layer => layer.index));
			}
			// The SVG keeps capture while React brings the grabbed polygon to the front.
			svg.setPointerCapture(event.pointerId);
			drag = { piece, id: event.pointerId, offsetX: point.x - piece.x, offsetY: point.y - piece.y, time: event.timeStamp, moved: false };
			piece.vx = piece.vy = piece.spin = 0;
			draw();
		};
		element.addEventListener("pointerdown", grab, { signal });
		piece.side.addEventListener("pointerdown", grab, { signal });
		element.addEventListener("keydown", (event) => {
			const offsets: Record<string, [number, number]> = {
				ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step],
				Enter: [0, -step], " ": [0, -step],
			};
			const offset = offsets[event.key];
			if (!offset) return;
			event.preventDefault();
			piece.x += offset[0];
			piece.y += offset[1];
			draw();
		}, { signal });
		element.addEventListener("keyup", () => settle(piece), { signal });
		element.addEventListener("blur", () => settle(piece), { signal });
	}
	svg.addEventListener("pointermove", (event) => {
		if (!reduced.matches) {
			const rect = svg.getBoundingClientRect();
			brushX = (event.clientX - rect.left) / rect.width;
			brushY = (event.clientY - rect.top) / rect.height;
			brushTime = performance.now();
			start();
		}
		if (!drag || event.pointerId !== drag.id) return;
		const point = pointFor(event);
		const { piece } = drag;
		const x = point.x - drag.offsetX;
		const y = point.y - drag.offsetY;
		const dt = Math.max(.008, (event.timeStamp - drag.time) / 1000);
		const speedLimit = span * 1.66;
		piece.vx = Math.max(-speedLimit, Math.min(speedLimit, (x - piece.x) / dt));
		piece.vy = Math.max(-speedLimit, Math.min(speedLimit, (y - piece.y) / dt));
		piece.x = x;
		piece.y = y;
		drag.moved = true;
		drag.time = event.timeStamp;
		draw();
	}, { signal });
	function release(event: PointerEvent) {
		if (!drag || event.pointerId !== drag.id) return;
		const { piece, time, moved } = drag;
		drag = null;
		if (event.timeStamp - time > 100 || event.type === "pointercancel") piece.vx = piece.vy = 0;
		if (!moved && event.type === "pointerup") piece.vy = -span * .36;
		piece.spin = piece.vx / span * 113;
		settle(piece);
	}
	svg.addEventListener("pointerup", release, { signal });
	svg.addEventListener("pointercancel", release, { signal });
	svg.addEventListener("lostpointercapture", release, { signal });
	draw();
	if (print) stage.dataset.painted = "";
	if (!reduced.matches && !location.hash) {
		for (const piece of pieces) {
			const dx = piece.cx - (view.x + view.width / 2);
			piece.x = dx * .4;
			piece.y = (piece.cy - (view.y + view.height / 2)) * .5;
			piece.angle = dx / view.width * 26.5;
		}
		settle(pieces[0]);
	}

	return () => {
		listeners.abort();
		size.disconnect();
		cancelAnimationFrame(frame);
		if (drag && svg.hasPointerCapture(drag.id)) svg.releasePointerCapture(drag.id);
		print?.dispose();
		delete stage.dataset.painted;
	};
}
