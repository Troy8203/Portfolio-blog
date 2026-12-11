import { containsPoint, type AsciiPolygon, type ViewBox } from "./polygons";

const cellWidth = 6;
const cellHeight = 10;
const brushRadius = 100;
const letters = "=+*#%@";

export const waveFont = "700 11px monospace";
const baseline = (row: number) => row * cellHeight + 8;

type Point = { x: number; y: number };

function letterAt(col: number, row: number, time: number, pointer: Point | null) {
	let shade = .5 + .28 * Math.sin(col * .22 + row * .16 - time * 1.8)
		+ .22 * Math.sin(row * .32 - col * .09 + time * 1.2);
	if (pointer) {
		const distance = Math.hypot((col + .5) * cellWidth - pointer.x, (row + .5) * cellHeight - pointer.y);
		const strength = Math.max(0, 1 - distance / brushRadius);
		shade += strength * .48 * Math.cos(distance * .09 - time * 6);
	}
	const index = Math.round(Math.max(0, Math.min(1, shade)) * (letters.length - 1));
	return letters[index];
}

interface InkRun { x: number; y: number; color: string; text: string }

export function waveStencil(faces: readonly AsciiPolygon[], view: ViewBox, maxColumns = 56) {
	if (!Number.isSafeInteger(maxColumns) || maxColumns < 1) throw new Error("waveColumns must be a positive integer.");
	const maxWidth = maxColumns * cellWidth;
	const maxHeight = Math.ceil(maxWidth / cellHeight) * cellHeight;
	const scale = Math.min(maxWidth / view.width, maxHeight / view.height);
	const cols = Math.max(1, Math.round(view.width * scale / cellWidth));
	const rows = Math.max(1, Math.round(view.height * scale / cellHeight));
	const frontFirst = [...faces].reverse().map(face => {
		let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
		for (const [x, y] of face.points) {
			left = Math.min(left, x);
			right = Math.max(right, x);
			top = Math.min(top, y);
			bottom = Math.max(bottom, y);
		}
		return { ...face, left, right, top, bottom };
	});
	const runs: InkRun[] = [];
	for (let row = 0; row < rows; row++) {
		let run: InkRun | undefined;
		const y = view.y + (row + .5) / rows * view.height;
		const rowFaces = frontFirst.filter(face => y >= face.top && y < face.bottom);
		for (let col = 0; col < cols; col++) {
			const x = view.x + (col + .5) / cols * view.width;
			const face = rowFaces.find(face => x >= face.left && x < face.right && containsPoint(face.points, x, y));
			if (!face) {
				run = undefined;
				continue;
			}
			if (run?.color !== face.color) {
				run = { x: col * cellWidth, y: baseline(row), color: face.color, text: "" };
				runs.push(run);
			}
			run.text += letterAt(col, row, 0, null);
		}
	}
	return { width: cols * cellWidth, height: rows * cellHeight, cellWidth, runs };
}

export function mountWaves(plate: HTMLElement, surface: HTMLElement) {
	const canvas = plate.querySelector("canvas")!;
	const ink = canvas.getContext("2d");
	if (!ink) return;
	// The printed SVG doubles as the stencil: animated glyphs never cross its edges.
	const grid = plate.querySelector("svg")!.viewBox.baseVal;
	const runs = Array.from(plate.querySelectorAll("text"), line => ({
		col: line.x.baseVal.getItem(0).value / cellWidth,
		row: Math.floor(line.y.baseVal.getItem(0).value / cellHeight),
		length: line.textContent!.length,
		color: getComputedStyle(line).fill,
	}));
	if (!runs.length) return;
	const listeners = new AbortController();
	const { signal } = listeners;
	const reduced = matchMedia("(prefers-reduced-motion: reduce)");
	const fine = matchMedia("(hover: hover) and (pointer: fine)");
	let visible = false;
	let pointer: Point | null = null;
	let timer = 0;
	let lastPaint = 0;
	let time = 0;
	let advance = cellWidth;

	const paint = () => {
		const now = performance.now();
		if (lastPaint) time += Math.min(now - lastPaint, 200) / 1000;
		lastPaint = now;
		ink.clearRect(0, 0, grid.width / cellWidth * advance, grid.height);
		for (const run of runs) {
			let line = "";
			for (let i = 0; i < run.length; i++) {
				line += letterAt(run.col + i, run.row, time, pointer);
			}
			ink.fillStyle = run.color;
			ink.fillText(line, run.col * advance, baseline(run.row));
		}
		timer = window.setTimeout(paint, 1000 / (pointer ? 30 : 12));
	};

	const sync = () => {
		window.clearTimeout(timer);
		lastPaint = 0;
		if (signal.aborted || !visible || reduced.matches || document.hidden) {
			pointer = null;
			return;
		}
		const scale = Math.min(devicePixelRatio, 2);
		const bounds = plate.getBoundingClientRect();
		const width = Math.max(1, Math.round(bounds.width * scale));
		const height = Math.max(1, Math.round(bounds.height * scale));
		if (canvas.width !== width) canvas.width = width;
		if (canvas.height !== height) canvas.height = height;
		ink.font = waveFont;
		advance = ink.measureText("@").width;
		ink.setTransform(canvas.width * cellWidth / (grid.width * advance), 0, 0, canvas.height / grid.height, 0, 0);
		paint();
		plate.dataset.painted = "";
	};

	surface.addEventListener("pointermove", event => {
		if (!visible || reduced.matches || !fine.matches || event.pointerType === "touch") return;
		const bounds = plate.getBoundingClientRect();
		const x = (event.clientX - bounds.left) / bounds.width * grid.width;
		const y = (event.clientY - bounds.top) / bounds.height * grid.height;
		const near = x > -brushRadius && x < grid.width + brushRadius
			&& y > -brushRadius && y < grid.height + brushRadius;
		pointer = near ? { x, y } : null;
	}, { signal });
	const release = () => { pointer = null; };
	surface.addEventListener("pointerleave", release, { signal });
	surface.addEventListener("pointercancel", release, { signal });
	fine.addEventListener("change", release, { signal });
	const intersection = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		sync();
	});
	const size = new ResizeObserver(sync);
	intersection.observe(plate);
	size.observe(plate);
	reduced.addEventListener("change", sync, { signal });
	document.addEventListener("visibilitychange", sync, { signal });

	return () => {
		listeners.abort();
		intersection.disconnect();
		size.disconnect();
		window.clearTimeout(timer);
		delete plate.dataset.painted;
	};
}
