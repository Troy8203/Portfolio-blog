// One oversized triangle runs the fragment shader over the whole drawing surface.
export function createSurface(canvas: HTMLCanvasElement, fragmentSource: string) {
	const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false });
	if (!gl) return null;

	function compile(type: number, source: string) {
		const shader = gl!.createShader(type)!;
		gl!.shaderSource(shader, source);
		gl!.compileShader(shader);
		return shader;
	}

	const vertex = compile(gl.VERTEX_SHADER, `
		attribute vec2 position;
		void main() { gl_Position = vec4(position, 0.0, 1.0); }
	`);
	const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
	const program = gl.createProgram()!;
	gl.attachShader(program, vertex);
	gl.attachShader(program, fragment);
	gl.linkProgram(program);
	gl.deleteShader(vertex);
	gl.deleteShader(fragment);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		console.warn("No se pudo iniciar el efecto WebGL:", gl.getProgramInfoLog(program));
		gl.deleteProgram(program);
		return null;
	}

	gl.useProgram(program);
	const buffer = gl.createBuffer();
	gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
	const position = gl.getAttribLocation(program, "position");
	gl.enableVertexAttribArray(position);
	gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

	function resize() {
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
		const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
		if (canvas.width !== width || canvas.height !== height) {
			canvas.width = width;
			canvas.height = height;
			gl!.viewport(0, 0, width, height);
		}
	}

	return {
		gl, uniform: (name: string) => gl.getUniformLocation(program, name), resize,
		dispose() {
			gl.useProgram(null);
			gl.deleteProgram(program);
			gl.deleteBuffer(buffer);
		},
	};
}
