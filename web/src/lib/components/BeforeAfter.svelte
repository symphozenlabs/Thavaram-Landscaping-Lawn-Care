<!--
	Before / after comparison. A real <input type="range"> spans the image so
	keyboard, touch and screen readers all work; the visuals follow its value.
	On first view it sweeps once to show it can be dragged.
-->
<script lang="ts">
	import type { Picture as Pic } from '#lib/content/types.ts';
	import { getI18n } from '#lib/i18n/index.ts';
	import { gsap, ScrollTrigger, reducedMotion } from '#lib/motion/index.ts';
	import Picture from './Picture.svelte';

	let { before, after, class: className = '' }: { before: Pic; after: Pic; class?: string } = $props();
	const i18n = getI18n();

	let pos = $state(50);
	let touched = false;

	function hint(node: HTMLElement) {
		if (reducedMotion()) return;
		const state = { v: 50 };
		const tl = gsap.timeline({ paused: true, onUpdate: () => !touched && (pos = state.v) });
		tl.to(state, { v: 78, duration: 1.1, ease: 'power2.inOut' })
			.to(state, { v: 26, duration: 1.4, ease: 'power2.inOut' })
			.to(state, { v: 50, duration: 1.0, ease: 'power2.inOut' });
		const st = ScrollTrigger.create({ trigger: node, start: 'top 65%', once: true, onEnter: () => tl.play() });
		return () => {
			st.kill();
			tl.kill();
		};
	}
</script>

<div class="ba {className}" style:--pos="{pos}%" {@attach hint} data-cursor={i18n.t.common.drag}>
	<div class="layer before">
		<Picture image={before} sizes="(max-width: 900px) 100vw, 80vw" />
	</div>
	<div class="layer after">
		<Picture image={after} sizes="(max-width: 900px) 100vw, 80vw" />
	</div>

	<span class="tag left label">{i18n.t.beforeAfter.before}</span>
	<span class="tag right label">{i18n.t.beforeAfter.after}</span>

	<div class="handle" aria-hidden="true">
		<span class="knob">
			<svg viewBox="-12 -12 24 24">
				<path d="M-4 -6 L-10 0 L-4 6 M4 -6 L10 0 L4 6" />
				<circle r="1.6" />
			</svg>
		</span>
	</div>

	<input
		type="range"
		min="0"
		max="100"
		step="0.5"
		bind:value={pos}
		oninput={() => (touched = true)}
		onpointerdown={() => (touched = true)}
		aria-label={i18n.t.a11y.drag}
	/>
</div>

<style>
	.ba {
		--pos: 50%;
		position: relative;
		aspect-ratio: 16 / 9;
		border-radius: var(--radius);
		overflow: hidden;
		user-select: none;
		touch-action: pan-y;
		background: var(--ink-raised);
	}
	.layer {
		position: absolute;
		inset: 0;
	}
	.after {
		clip-path: inset(0 0 0 var(--pos));
	}
	.tag {
		position: absolute;
		top: 18px;
		padding: 8px 14px;
		border-radius: 999px;
		background: rgb(18 18 15 / 0.6);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		color: var(--ivory);
		pointer-events: none;
	}
	.tag.left {
		left: 18px;
	}
	.tag.right {
		right: 18px;
		background: rgb(219 182 113 / 0.9);
		color: var(--ink);
	}
	.handle {
		position: absolute;
		top: 0;
		bottom: 0;
		left: var(--pos);
		width: 2px;
		translate: -1px 0;
		background: var(--gold);
		box-shadow: 0 0 24px rgb(0 0 0 / 0.4);
		pointer-events: none;
	}
	.knob {
		position: absolute;
		top: 50%;
		left: 50%;
		translate: -50% -50%;
		display: grid;
		place-items: center;
		width: 64px;
		height: 64px;
		border-radius: 50%;
		background: var(--gold);
		box-shadow: 0 10px 30px rgb(0 0 0 / 0.35);
	}
	.knob svg {
		width: 30px;
		fill: none;
		stroke: var(--ink);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.knob circle {
		fill: var(--ink);
		stroke: none;
	}
	input {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		opacity: 0;
		cursor: ew-resize;
		appearance: none;
		touch-action: pan-y;
	}
	.ba:has(input:focus-visible) .knob {
		outline: 3px solid var(--ivory);
		outline-offset: 3px;
	}
	@media (max-width: 700px) {
		.ba {
			aspect-ratio: 4 / 5;
		}
		.knob {
			width: 52px;
			height: 52px;
		}
	}
</style>
