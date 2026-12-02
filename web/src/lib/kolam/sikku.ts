/**
 * Sikku kolam generator.
 *
 * A sikku (knotted) kolam is a single closed line woven around a pattern of
 * dots (pulli). We model it as a "mirror curve":
 *
 *  - Dots sit at the centres of grid cells. A `shape` mask decides which cells
 *    carry a dot — a square block, the traditional 1-3-5-7-5-3-1 diamond, etc.
 *  - The line travels diagonally between the midpoints of cell edges, so it
 *    always runs at 45° between dots, exactly like the hand-painted kolam on
 *    the Thavaram studio wall.
 *  - Where a cell edge has a dot on only one side it is the border: the line
 *    bounces back, drawing the round loop around each outer dot.
 *  - Where both sides have dots the line either crosses straight through, or
 *    meets a "mirror" and turns — which gives each kolam its own shape.
 *
 * Without mirrors the line splits into several separate loops. A mirror placed
 * where two *different* loops cross always merges them, so we keep adding
 * mirrors (in symmetric orbits where possible) until exactly one unbroken line
 * remains — the defining rule of sikku kolam.
 *
 * Pure and deterministic: the same options always produce the same kolam, so
 * the server-rendered SVG and the hydrated client match exactly.
 */

export type KolamShape = 'square' | 'diamond' | ((i: number, j: number, cols: number, rows: number) => boolean);

export type KolamOptions = {
	cols: number;
	rows?: number;
	shape?: KolamShape;
	seed?: number;
	/** Rotate the finished drawing 45°. Default false. */
	rotate?: boolean;
	/** Distance between neighbouring dots in output units. Default 24. */
	spacing?: number;
	/** How far edge loops bulge outwards (0.5 = tight corner, 1.3 = full petal). */
	petal?: number;
	/** Roundness of inner turns. Keep ≤ 0.5 so neighbouring strands never touch. */
	turn?: number;
	/** Extra symmetric mirrors that keep a single line, for richer knots (0–1). */
	density?: number;
};

export type Kolam = {
	d: string;
	dots: { x: number; y: number; r: number }[];
	viewBox: string;
	width: number;
	height: number;
	loops: number;
};

type Mirror = 0 | 1 | 2; // 0 = cross, 1 = wall (perpendicular to the dot pair), 2 = link (parallel)
type State = { x: number; y: number; dx: number; dy: number };

const DIRS: [number, number][] = [
	[1, 1],
	[1, -1],
	[-1, 1],
	[-1, -1]
];

function mulberry32(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function shapeMask(shape: KolamShape, cols: number, rows: number): boolean[] {
	const mask: boolean[] = [];
	const ci = (cols - 1) / 2;
	const cj = (rows - 1) / 2;
	const r = Math.min(ci, cj);
	for (let j = 0; j < rows; j++) {
		for (let i = 0; i < cols; i++) {
			if (typeof shape === 'function') mask.push(shape(i, j, cols, rows));
			else if (shape === 'diamond') mask.push(Math.abs(i - ci) + Math.abs(j - cj) <= r + 0.01);
			else mask.push(true);
		}
	}
	return mask;
}

class Grid {
	readonly cols: number;
	readonly rows: number;
	readonly W: number;
	readonly H: number;
	readonly mask: boolean[];
	mirrors: Mirror[];

	constructor(cols: number, rows: number, mask: boolean[]) {
		this.cols = cols;
		this.rows = rows;
		this.W = cols * 2;
		this.H = rows * 2;
		this.mask = mask;
		this.mirrors = new Array((this.W + 1) * (this.H + 1)).fill(0);
	}

	key(x: number, y: number) {
		return y * (this.W + 1) + x;
	}

	cell(i: number, j: number) {
		return i >= 0 && j >= 0 && i < this.cols && j < this.rows && this.mask[j * this.cols + i];
	}

	/** 0 = not on the curve, 1 = border (bounce), 2 = interior (cross or mirror). */
	kind(x: number, y: number): 0 | 1 | 2 {
		let a: boolean;
		let b: boolean;
		if (x % 2 === 0) {
			const j = (y - 1) / 2;
			a = this.cell(x / 2 - 1, j);
			b = this.cell(x / 2, j);
		} else {
			const i = (x - 1) / 2;
			a = this.cell(i, y / 2 - 1);
			b = this.cell(i, y / 2);
		}
		return a && b ? 2 : a || b ? 1 : 0;
	}

	segValid(x: number, y: number, dx: number, dy: number) {
		const nx = x + dx;
		const ny = y + dy;
		if (nx < 0 || ny < 0 || nx > this.W || ny > this.H) return false;
		return this.cell(Math.floor((x + dx / 2) / 2), Math.floor((y + dy / 2) / 2));
	}

	/** Direction after arriving at (x, y) travelling (dx, dy). */
	turn(x: number, y: number, dx: number, dy: number): [number, number] {
		const k = this.kind(x, y);
		const verticalEdge = x % 2 === 0; // edge between horizontally adjacent cells
		if (k === 1) return verticalEdge ? [-dx, dy] : [dx, -dy];
		const m = this.mirrors[this.key(x, y)];
		if (m === 0) return [dx, dy];
		const flipX = verticalEdge ? m === 1 : m === 2;
		return flipX ? [-dx, dy] : [dx, -dy];
	}

	seg(x: number, y: number, dx: number, dy: number) {
		return (2 * y + dy) * (2 * this.W + 2) + (2 * x + dx);
	}

	trace() {
		const segLoop = new Map<number, number>();
		const loops: State[][] = [];
		const limit = 8 * (this.W + 1) * (this.H + 1);
		for (let y = 0; y <= this.H; y++) {
			for (let x = 0; x <= this.W; x++) {
				if ((x + y) % 2 === 0 || this.kind(x, y) === 0) continue;
				for (const [dx, dy] of DIRS) {
					if (!this.segValid(x, y, dx, dy) || segLoop.has(this.seg(x, y, dx, dy))) continue;
					const id = loops.length;
					const states: State[] = [];
					let s: State = { x, y, dx, dy };
					for (let guard = 0; guard < limit; guard++) {
						segLoop.set(this.seg(s.x, s.y, s.dx, s.dy), id);
						states.push(s);
						const qx = s.x + s.dx;
						const qy = s.y + s.dy;
						const [ndx, ndy] = this.turn(qx, qy, s.dx, s.dy);
						s = { x: qx, y: qy, dx: ndx, dy: ndy };
						if (s.x === x && s.y === y && s.dx === dx && s.dy === dy) break;
					}
					loops.push(states);
				}
			}
		}
		return { loops, segLoop };
	}

	interior(): [number, number][] {
		const pts: [number, number][] = [];
		for (let y = 1; y < this.H; y++)
			for (let x = 1; x < this.W; x++) if ((x + y) % 2 === 1 && this.kind(x, y) === 2) pts.push([x, y]);
		return pts;
	}

	/** Symmetry orbit (D4 for square boxes, D2 otherwise) restricted to interior points. */
	orbit(x: number, y: number): [number, number][] {
		const { W, H } = this;
		const pts: [number, number][] = [
			[x, y],
			[W - x, y],
			[x, H - y],
			[W - x, H - y]
		];
		if (W === H) pts.push([y, x], [W - y, x], [y, H - x], [W - y, H - x]);
		const seen = new Set<number>();
		return pts.filter(([px, py]) => {
			const k = this.key(px, py);
			if (seen.has(k) || this.kind(px, py) !== 2 || this.mirrors[k] !== 0) return false;
			seen.add(k);
			return true;
		});
	}
}

function shuffle<T>(arr: T[], rand: () => number): T[] {
	for (let i = arr.length - 1; i > 0; i--) {
		const j = Math.floor(rand() * (i + 1));
		[arr[i], arr[j]] = [arr[j], arr[i]];
	}
	return arr;
}

function weave(g: Grid, rand: () => number, density: number) {
	let { loops, segLoop } = g.trace();
	const loopsAt = (x: number, y: number) => [segLoop.get(g.seg(x, y, 1, 1)), segLoop.get(g.seg(x, y, 1, -1))];
	const setOrbit = (orbit: [number, number][], m: Mirror) => {
		for (const [px, py] of orbit) g.mirrors[g.key(px, py)] = m;
	};

	// 1. Symmetric merges keep the kolam balanced, like a hand-drawn one.
	for (const [x, y] of shuffle(g.interior(), rand)) {
		if (loops.length === 1) break;
		if (g.mirrors[g.key(x, y)] !== 0) continue;
		const [a, b] = loopsAt(x, y);
		if (a === b) continue;
		const orbit = g.orbit(x, y);
		setOrbit(orbit, rand() < 0.5 ? 1 : 2);
		const next = g.trace();
		if (next.loops.length < loops.length) ({ loops, segLoop } = next);
		else setOrbit(orbit, 0);
	}

	// 2. Guaranteed merge: a mirror where two different loops cross joins them.
	while (loops.length > 1) {
		const spot = g.interior().find(([x, y]) => {
			if (g.mirrors[g.key(x, y)] !== 0) return false;
			const [a, b] = loopsAt(x, y);
			return a !== b;
		});
		if (!spot) break;
		g.mirrors[g.key(spot[0], spot[1])] = rand() < 0.5 ? 1 : 2;
		({ loops, segLoop } = g.trace());
	}

	// 3. Optional richness: symmetric mirror sets that still leave one line.
	if (density > 0) {
		const pts = shuffle(g.interior(), rand);
		const attempts = Math.round(pts.length * density);
		for (let i = 0; i < attempts; i++) {
			const [x, y] = pts[i];
			if (g.mirrors[g.key(x, y)] !== 0) continue;
			const orbit = g.orbit(x, y);
			setOrbit(orbit, rand() < 0.5 ? 1 : 2);
			const next = g.trace();
			if (next.loops.length === 1) ({ loops, segLoop } = next);
			else setOrbit(orbit, 0);
		}
	}

	return loops;
}

const fmt = (n: number) => (Math.round(n * 100) / 100).toString();

export function generateKolam(options: KolamOptions): Kolam {
	const cols = Math.max(1, Math.floor(options.cols));
	const rows = Math.max(1, Math.floor(options.rows ?? cols));
	const spacing = options.spacing ?? 24;
	const petal = options.petal ?? 0.95;
	const turnK = options.turn ?? 0.45;
	const rand = mulberry32(options.seed ?? 7);

	const g = new Grid(cols, rows, shapeMask(options.shape ?? 'square', cols, rows));
	const loops = weave(g, rand, options.density ?? 0);

	const u = spacing / 2;
	const cx = g.W / 2;
	const cy = g.H / 2;
	const c = Math.SQRT1_2;
	const project = (x: number, y: number): [number, number] => {
		const px = (x - cx) * u;
		const py = (y - cy) * u;
		return options.rotate ? [(px - py) * c, (px + py) * c] : [px, py];
	};

	let d = '';
	for (const states of loops) {
		const n = states.length;
		const mid = (i: number): [number, number] => {
			const s = states[((i % n) + n) % n];
			return [s.x + s.dx / 2, s.y + s.dy / 2];
		};
		const [sx, sy] = project(...mid(0));
		d += `M${fmt(sx)} ${fmt(sy)}`;
		for (let i = 1; i <= n; i++) {
			const prev = states[(i - 1) % n];
			const cur = states[i % n];
			const [mx, my] = mid(i);
			const [ex, ey] = project(mx, my);
			if (prev.dx === cur.dx && prev.dy === cur.dy) {
				d += `L${fmt(ex)} ${fmt(ey)}`;
				continue;
			}
			const k = g.kind(cur.x, cur.y) === 1 ? petal : turnK;
			const [ax, ay] = mid(i - 1);
			const [c1x, c1y] = project(ax + prev.dx * k, ay + prev.dy * k);
			const [c2x, c2y] = project(mx - cur.dx * k, my - cur.dy * k);
			d += `C${fmt(c1x)} ${fmt(c1y)} ${fmt(c2x)} ${fmt(c2y)} ${fmt(ex)} ${fmt(ey)}`;
		}
		d += 'Z';
	}

	const dots: Kolam['dots'] = [];
	for (let j = 0; j < rows; j++) {
		for (let i = 0; i < cols; i++) {
			if (!g.cell(i, j)) continue;
			const [x, y] = project(2 * i + 1, 2 * j + 1);
			dots.push({ x, y, r: Math.hypot(x, y) });
		}
	}

	const pad = u * (0.6 + petal * 0.55);
	const halfW = options.rotate ? (cx + cy) * u * c : cx * u;
	const halfH = options.rotate ? (cx + cy) * u * c : cy * u;
	const w = 2 * (halfW + pad);
	const h = 2 * (halfH + pad);

	return {
		d,
		dots,
		viewBox: `${fmt(-w / 2)} ${fmt(-h / 2)} ${fmt(w)} ${fmt(h)}`,
		width: w,
		height: h,
		loops: loops.length
	};
}

/** A long two-row kolam band for section dividers. */
export function generateBand(cols: number, seed = 3, spacing = 22): Kolam {
	return generateKolam({ cols, rows: 2, seed, spacing, petal: 1.15, turn: 0.42 });
}
