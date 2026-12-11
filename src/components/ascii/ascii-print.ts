import { createSurface } from "./webgl";

const characters = " .:-+=*#%@";
const fragment = `
	precision highp float;
	uniform sampler2D fronts;
	uniform sampler2D sides;
	uniform sampler2D letters;
	uniform vec2 cells;
	uniform vec2 resolution;
	uniform vec3 brushInks[2];
	uniform float time;
	uniform vec3 cursor;
	void main() {
		vec2 pixel = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y);
		vec2 grid = pixel / resolution * cells;
		vec2 cell = floor(grid);
		vec2 sampleAt = (cell + .5) / cells;
		vec4 front = texture2D(fronts, sampleAt);
		vec4 side = texture2D(sides, sampleAt);
		float visibleSide = side.a * (1. - front.a);
		float opacity = front.a + visibleSide;
		vec2 distanceToBrush = (cell + .5 - cursor.xy * cells) * vec2(1., 1.65);
		float wake = exp(-.05 * dot(distanceToBrush, distanceToBrush)) * cursor.z;
		if (opacity == 0. && wake < .06) discard;
		vec3 ink = (front.rgb * front.a + .82 * side.rgb * visibleSide) / max(opacity, .0001);
		float grain = sin(cell.x * .13 + sin(cell.y * .17 + time * .32))
			+ sin(cell.y * .11 - cell.x * .06 + time * .24);
		// The silhouettes are made of whole characters, even along diagonal edges.
		// Heavy type prints the fronts. The exposed sides use a different weight of ink.
		float glyph = floor(clamp(7.9 + .78 * grain + wake, 7.0, 9.0));
		if (opacity == 0.) {
			glyph = wake > .55 ? 6. : wake > .22 ? 4. : 2.;
			ink = mix(brushInks[0], brushInks[1], .5 + .5 * sin(cell.x * .15 + time));
			opacity = wake * .45;
		} else if (visibleSide > front.a) {
			glyph = grain < -.8 ? 4. : grain > 1.4 ? 5. : 6.;
		}
		float coverage = texture2D(letters, vec2((glyph + fract(grid.x)) / 10.0, fract(grid.y))).a * opacity;
		gl_FragColor = vec4(ink * coverage, coverage);
	}`;

export function createPolygonPrint(canvas: HTMLCanvasElement, svg: SVGSVGElement) {
	const surface = createSurface(canvas, fragment);
	if (!surface) return;
	const { gl, uniform } = surface;
	const mask = document.createElement("canvas");
	const brush = mask.getContext("2d")!;
	const atlas = document.createElement("canvas");
	const type = atlas.getContext("2d")!;
	const sidePaths = svg.querySelectorAll<SVGPathElement>("[data-side]");
	const shapes = new Map(Array.from(svg.querySelectorAll("polygon"), (element, index) => {
		const color = getComputedStyle(element).color;
		const points = Array.from(element.points);
		const front = new Path2D();
		front.moveTo(points[0].x, points[0].y);
		for (const p of points) front.lineTo(p.x, p.y);
		const sides = new Path2D(sidePaths[index].getAttribute("d")!);
		front.closePath();
		return [element, { front, sides, color }] as const;
	}));
	// Only the pointer's two-colour trail needs uniforms. Polygon inks live in the textures.
	const colors = [...new Set(Array.from(shapes.values(), shape => shape.color))];
	gl.uniform3fv(uniform("brushInks"), [colors[0], colors[colors.length - 1]].flatMap(color => {
		type.clearRect(0, 0, 1, 1);
		type.fillStyle = color;
		type.fillRect(0, 0, 1, 1);
		const [r, g, b] = type.getImageData(0, 0, 1, 1).data;
		return [r / 255, g / 255, b / 255];
	}));
	function texture(unit: number, name: string) {
		const texture = gl.createTexture();
		gl.activeTexture(gl.TEXTURE0 + unit);
		gl.bindTexture(gl.TEXTURE_2D, texture);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		gl.uniform1i(uniform(name), unit);
		return texture;
	}
	const textures = [texture(0, "fronts"), texture(1, "letters"), texture(2, "sides")];
	const grid = uniform("cells");
	const resolution = uniform("resolution");
	const clock = uniform("time");
	const cursor = uniform("cursor");
	const view = svg.viewBox.baseVal;

	function resize() {
		surface!.resize();
		const spacing = canvas.clientWidth < 400 ? 5 : 7;
		const cols = Math.max(1, Math.round(canvas.clientWidth / spacing));
		const rows = Math.max(1, Math.round(canvas.clientHeight / (spacing * 1.65)));
		// Sample the middle of each cell rather than blending the colours of adjacent pieces.
		mask.width = cols * 3;
		mask.height = rows * 3;
		const w = Math.max(1, Math.round(canvas.width / cols));
		const h = Math.max(1, Math.round(canvas.height / rows));
		atlas.width = characters.length * w;
		atlas.height = h;
		type.font = `bold ${h}px ui-monospace, monospace`;
		type.textAlign = "center";
		type.textBaseline = "middle";
		type.fillStyle = "white";
		type.strokeStyle = "white";
		type.lineWidth = h * .027;
		Array.from(characters).forEach((glyph, i) => {
			type.strokeText(glyph, (i + .5) * w, h * .54, w);
			type.fillText(glyph, (i + .5) * w, h * .54, w);
		});
		gl.activeTexture(gl.TEXTURE1);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
		gl.uniform2f(grid, cols, rows);
		gl.uniform2f(resolution, canvas.width, canvas.height);
	}
	function draw(pieces: readonly { element: SVGPolygonElement }[], now: number, x: number, y: number, wake: number) {
		if (gl.isContextLost()) return;
		// Keep the two layers separate so any CSS ink can be used on either face.
		for (const side of [true, false]) {
			brush.resetTransform();
			brush.clearRect(0, 0, mask.width, mask.height);
			brush.scale(mask.width / view.width, mask.height / view.height);
			brush.translate(-view.x, -view.y);
			for (const { element } of pieces) {
				const shape = shapes.get(element)!;
				const m = element.transform.baseVal.getItem(0).matrix;
				brush.save();
				brush.transform(m.a, m.b, m.c, m.d, m.e, m.f);
				brush.fillStyle = shape.color;
				brush.fill(side ? shape.sides : shape.front, side ? "nonzero" : "evenodd");
				brush.restore();
			}
			gl.activeTexture(side ? gl.TEXTURE2 : gl.TEXTURE0);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask);
		}
		gl.uniform1f(clock, now / 1000);
		gl.uniform3f(cursor, x, y, wake);
		gl.clear(gl.COLOR_BUFFER_BIT);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
	}
	resize();
	return {
		resize, draw,
		dispose() {
			for (const texture of textures) gl.deleteTexture(texture);
			surface.dispose();
		},
	};
}
