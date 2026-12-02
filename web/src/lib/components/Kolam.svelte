<!--
	Renders a generated sikku kolam as SVG and draws it the traditional way:
	the pulli (dots) are placed first, from the centre outwards, then one
	unbroken line is traced around them with a glowing "chalk" tip.

	The full drawing is in the server-rendered HTML, so without JS (or with
	reduced motion) the finished kolam simply shows.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { generateKolam, type KolamShape } from '#lib/kolam/sikku.ts';
	import { gsap, ScrollTrigger, reducedMotion } from '#lib/motion/index.ts';

	type Props = {
		cols?: number;
		rows?: number;
		shape?: KolamShape;
		seed?: number;
		density?: number;
		petal?: number;
		turn?: number;
		spacing?: number;
		rotate?: boolean;
		/** When to draw: on mount, when scrolled into view, scrubbed with scroll, or never. */
		draw?: 'load' | 'inview' | 'scroll' | 'none';
		/** Start drawing only once this is true (e.g. after the preloader). */
		ready?: boolean;
		duration?: number;
		delay?: number;
		tip?: boolean;
		strokeWidth?: number;
		dotRadius?: number;
		/** Element whose scroll position drives `draw="scroll"`. Defaults to the SVG. */
		scrollTrigger?: HTMLElement | null;
		scrollStart?: string;
		scrollEnd?: string;
		class?: string;
		ondrawn?: () => void;
	};

	let {
		cols = 7,
		rows,
		shape = 'diamond',
		seed = 7,
		density = 0,
		petal,
		turn,
		spacing = 24,
		rotate = false,
		draw = 'inview',
		ready = true,
		duration = 2.8,
		delay = 0,
		tip = true,
		strokeWidth = 2,
		dotRadius = 2.1,
		scrollTrigger = null,
		scrollStart = 'top 85%',
		scrollEnd = 'bottom 35%',
		class: className = '',
		ondrawn
	}: Props = $props();

	const kolam = $derived(generateKolam({ cols, rows, shape, seed, density, petal, turn, spacing, rotate }));
	const maxR = $derived(Math.max(1, ...kolam.dots.map((d) => d.r)));

	let svg: SVGSVGElement;
	let path: SVGPathElement;
	let tipEl = $state<SVGCircleElement>();
	let armed = $state(false);
	let mounted = $state(false);

	onMount(() => {
		mounted = true;
	});

	$effect(() => {
		// Re-run when the drawing or trigger conditions change.
		void kolam.d;
		if (!mounted || draw === 'none' || reducedMotion()) return;
		if (!ready) {
			armed = true;
			return;
		}

		armed = true;
		const length = path.getTotalLength();
		path.style.strokeDasharray = `${length} ${length}`;
		path.style.strokeDashoffset = `${length}`;
		const dots = Array.from(svg.querySelectorAll<SVGCircleElement>('.dot'));
		const state = { p: 0 };

		const paint = () => {
			path.style.strokeDashoffset = `${length * (1 - state.p)}`;
			if (tipEl) {
				const pt = path.getPointAtLength(length * state.p);
				tipEl.setAttribute('cx', pt.x.toFixed(2));
				tipEl.setAttribute('cy', pt.y.toFixed(2));
			}
		};

		const tl = gsap.timeline({ paused: true, delay: draw === 'scroll' ? 0 : delay, onComplete: () => ondrawn?.() });
		tl.fromTo(
			dots,
			{ scale: 0, opacity: 0 },
			{
				scale: 1,
				opacity: 1,
				duration: draw === 'scroll' ? 0.5 : 0.45,
				ease: 'back.out(3)',
				stagger: (i) => (dots[i] ? Number(dots[i].dataset.r) * (draw === 'scroll' ? 0.25 : 0.5) : 0)
			},
			0
		);
		if (tipEl) tl.fromTo(tipEl, { opacity: 0 }, { opacity: 1, duration: 0.2 }, draw === 'scroll' ? 0.35 : 0.55);
		tl.to(state, { p: 1, duration, ease: draw === 'scroll' ? 'none' : 'power2.inOut', onUpdate: paint }, draw === 'scroll' ? 0.35 : 0.55);
		if (tipEl) tl.to(tipEl, { opacity: 0, duration: 0.5 }, '>-0.1');

		let st: ScrollTrigger | undefined;
		if (draw === 'load') tl.play();
		else if (draw === 'inview') {
			st = ScrollTrigger.create({ trigger: svg, start: 'top 88%', once: true, onEnter: () => tl.play() });
		} else if (draw === 'scroll') {
			st = ScrollTrigger.create({
				trigger: scrollTrigger ?? svg,
				start: scrollStart,
				end: scrollEnd,
				scrub: 0.6,
				animation: tl
			});
		}

		return () => {
			st?.kill();
			tl.kill();
		};
	});
</script>

<svg
	bind:this={svg}
	class="kolam {className}"
	class:armed
	viewBox={kolam.viewBox}
	style:--sw={strokeWidth}
	aria-hidden="true"
	focusable="false"
>
	<g class="dots">
		{#each kolam.dots as dot, i (i)}
			<circle class="dot" cx={dot.x} cy={dot.y} r={dotRadius} data-r={(dot.r / maxR).toFixed(3)} />
		{/each}
	</g>
	<path bind:this={path} class="line" d={kolam.d} />
	{#if tip && draw !== 'none'}
		<circle bind:this={tipEl} class="tip" r={dotRadius * 2.2} cx="0" cy="0" />
	{/if}
</svg>

<style>
	.kolam {
		overflow: visible;
		color: var(--kolam-color, var(--gold));
	}
	.line {
		fill: none;
		stroke: currentColor;
		stroke-width: var(--sw);
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.dot {
		fill: var(--kolam-dot, currentColor);
		transform-box: fill-box;
		transform-origin: center;
	}
	.tip {
		fill: var(--kolam-tip, var(--gold-soft));
		opacity: 0;
		filter: drop-shadow(0 0 6px var(--kolam-tip, var(--gold-soft)));
	}
	/* Before the timeline takes over, keep an armed kolam blank to avoid a flash. */
	.armed .line {
		stroke-dasharray: 0 99999;
	}
	.armed .dot {
		opacity: 0;
	}
</style>
