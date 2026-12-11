export type Point = readonly [x: number, y: number];

export interface AsciiPolygon {
	points: readonly Point[];
	color: string;
	label?: string;
}

export interface ViewBox { x: number; y: number; width: number; height: number }

export function circlePoints(cx: number, cy: number, radius: number): Point[] {
	return Array.from({ length: 64 }, (_, i) => {
		const angle = 2 * Math.PI * i / 64;
		return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
	});
}

export function readViewBox(value: string): ViewBox {
	const numbers = value.trim().split(/[\s,]+/).map(Number);
	const [x, y, width, height] = numbers;
	if (numbers.length !== 4 || !numbers.every(Number.isFinite) || width <= 0 || height <= 0) {
		throw new Error(`Invalid SVG viewBox: ${value}`);
	}
	return { x, y, width, height };
}

/** Faces exposed when a polygon is projected towards (depth, -depth). */
export function projectedSides(points: readonly Point[], depth: number): Point[][] {
	if (!depth) return [];
	const twiceArea = points.reduce((area, [x, y], i) => {
		const [nextX, nextY] = points[(i + 1) % points.length];
		return area + x * nextY - nextX * y;
	}, 0);
	const sides: Point[][] = [];
	for (const [i, [x, y]] of points.entries()) {
		const [nextX, nextY] = points[(i + 1) % points.length];
		if ((nextX - x + nextY - y) * twiceArea * depth <= 0) continue;
		sides.push([[x, y], [nextX, nextY], [nextX + depth, nextY - depth], [x + depth, y - depth]]);
	}
	return sides;
}

/** Even/odd fill works for concave outlines and either winding direction. */
export function containsPoint(points: readonly Point[], x: number, y: number) {
	let inside = false;
	for (let i = 0, previous = points.length - 1; i < points.length; previous = i++) {
		const [ax, ay] = points[previous];
		const [bx, by] = points[i];
		if ((ay > y) !== (by > y) && x < ax + (y - ay) * (bx - ax) / (by - ay)) inside = !inside;
	}
	return inside;
}
