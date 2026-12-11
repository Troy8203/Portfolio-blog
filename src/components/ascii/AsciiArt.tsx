import { useEffect, useId, useMemo, useRef, useState } from "react";
import { mountDraggableArt } from "./ascii-drag";
import { mountWaves, waveFont, waveStencil } from "./ascii-waves";
import { projectedSides, readViewBox, type AsciiPolygon } from "./polygons";
import styles from "./AsciiArt.module.css";

interface AsciiArtProps {
	polygons: readonly AsciiPolygon[];
	viewBox: string;
	draggable?: boolean;
	/** Offset of the exposed sides in the drawing's coordinate system. */
	depth?: number;
	/** Maximum number of character columns in wave mode. */
	waveColumns?: number;
	label?: string;
	describedBy?: string;
}

export default function AsciiArt({ polygons, viewBox, draggable = false, depth = 0, waveColumns, label, describedBy }: AsciiArtProps) {
	const stageRef = useRef<HTMLDivElement>(null);
	const patternId = `ascii-${useId()}`;
	const { view, pieces, waves } = useMemo(() => {
		const view = readViewBox(viewBox);
		const pieces = polygons.map((polygon, index) => {
			const { points } = polygon;
			if (points.length < 3 || points.some(([x, y]) => !Number.isFinite(x) || !Number.isFinite(y))) {
				throw new Error("An ASCII polygon needs at least three finite points.");
			}
			return { ...polygon, index, sides: projectedSides(points, depth) };
		});
		const waves = draggable ? null : waveStencil([
			...pieces.flatMap(({ sides, color }) => sides.map(points => ({ points, color }))),
			...pieces,
		], view, waveColumns);
		return { view, pieces, waves };
	}, [polygons, viewBox, draggable, depth, waveColumns]);

	const [stack, setStack] = useState<{ source: typeof pieces; order: number[] } | null>(null);
	const orderedPieces = stack?.source === pieces ? stack.order.map(index => pieces[index]) : pieces;
	const patternHeight = Math.min(view.width, view.height) / 36;

	useEffect(() => {
		const stage = stageRef.current!;
		if (draggable) {
			return mountDraggableArt(stage, order => setStack({ source: pieces, order }));
		}
		return mountWaves(stage, stage.closest<HTMLElement>("[data-ascii-surface]") ?? stage);
	}, [draggable, pieces]);

	return (
		<div ref={stageRef} className={styles.art} data-ascii-art="" data-draggable={draggable || undefined}
			style={{ aspectRatio: `${view.width} / ${view.height}` }}>
			<svg
				viewBox={waves ? `0 0 ${waves.width} ${waves.height}` : viewBox}
				preserveAspectRatio="none"
				role={draggable ? "group" : label ? "img" : undefined}
				aria-hidden={!draggable && !label ? true : undefined}
				aria-label={label ?? (draggable ? "Polígonos interactivos" : undefined)}
				aria-describedby={describedBy}
			>
				{waves ? (
					<g style={{ font: waveFont }}>
						{waves.runs.map(({ x, y, text, color }) => (
							<text key={`${x}-${y}`} x={x} y={y} fill={color}
								textLength={text.length * waves.cellWidth} lengthAdjust="spacingAndGlyphs">{text}</text>
						))}
					</g>
				) : (
					<>
						<defs>
							{pieces.flatMap(({ color, index }) => ["front", "side"].map(face => (
								<pattern key={`${face}-${index}`} id={`${patternId}-${face}-${index}`}
									patternUnits="userSpaceOnUse" viewBox="0 0 68 42"
									width={patternHeight * 68 / 42} height={patternHeight}>
									<text x="0" y="35" fill={color} fontFamily="monospace" fontSize="40" fontWeight="bold">
										{face === "front" ? "#%#" : "*+*"}
									</text>
								</pattern>
							)))}
						</defs>
						<g aria-hidden="true">
							{orderedPieces.map(({ index, sides }) => (
								<path key={index} data-side="" d={sides.map(edge => `M${edge.join(" ")}Z`).join(" ")}
									fill={`url(#${patternId}-side-${index})`} />
							))}
						</g>
						{orderedPieces.map(({ index, points, color, label: pieceLabel }) => (
							<polygon key={index} data-index={index} points={points.join(" ")} style={{ color }}
								fill={`url(#${patternId}-front-${index})`} fillRule="evenodd"
								role="button" tabIndex={0} aria-label={pieceLabel ?? `Polígono ${index + 1}`} />
						))}
					</>
				)}
			</svg>
			<canvas key={draggable ? "webgl" : "2d"} aria-hidden="true" />
		</div>
	);
}
