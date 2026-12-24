<!--
	First-visit intro: the lotus emblem traces itself, then the name appears in
	both languages — தாவரம் · a small sikku kolam drawing itself · THAVARAM —
	and the curtain lifts. Skipped for the rest of the session. Fail-safes: a CSS
	animation hides it after 4s even if JS never runs, and <noscript> hides it.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import Logo from './Logo.svelte';
	import { intro } from '#lib/motion/intro.svelte.ts';
	import { reducedMotion } from '#lib/motion/index.ts';

	let gone = $state(false);
	let leaving = $state(false);

	onMount(() => {
		let seen = false;
		try {
			seen = sessionStorage.getItem('thv-intro') === '1';
			sessionStorage.setItem('thv-intro', '1');
		} catch {
			/* storage blocked: just play */
		}
		if (seen || reducedMotion()) {
			gone = true;
			intro.done = true;
			return;
		}
		const t1 = setTimeout(() => (leaving = true), 2500);
		const t2 = setTimeout(() => (intro.done = true), 2750);
		const t3 = setTimeout(() => (gone = true), 3600);
		return () => [t1, t2, t3].forEach(clearTimeout);
	});
</script>

<svelte:head>
	<noscript><style>.preloader{display:none!important}</style></noscript>
</svelte:head>

{#if !gone}
	<div class="preloader" class:leaving aria-hidden="true">
		<div class="mark">
			<Logo variant="emblem" drawing class="emblem" />
			<div class="names">
				<p class="name tamil" lang="ta">தாவரம்</p>
				<svg class="knot" viewBox="-12 -12 24 24">
					<path
						pathLength="1"
						d="M0 -8 C4 -8 4 -4 0 0 C-4 4 -4 8 0 8 C4 8 4 4 0 0 C-4 -4 -4 -8 0 -8Z M-8 0 C-8 -4 -4 -4 0 0 C4 4 8 4 8 0 C8 -4 4 -4 0 0 C-4 4 -8 4 -8 0Z"
					/>
					<circle cx="0" cy="-4" r="1.1" /><circle cx="4" cy="0" r="1.1" /><circle cx="0" cy="4" r="1.1" /><circle cx="-4" cy="0" r="1.1" />
				</svg>
				<Logo variant="wordmark" class="name-en" />
			</div>
			<p class="sub">Landscaping &amp; Lawn Care</p>
		</div>
	</div>
{/if}

<style>
	.preloader {
		position: fixed;
		inset: 0;
		z-index: 1000;
		display: grid;
		place-items: center;
		background: var(--ink);
		clip-path: inset(0 0 0 0);
		transition: clip-path 1s var(--ease-in-out);
		animation: failsafe 0.6s 4.4s forwards;
	}
	:global(html[data-intro='seen']) .preloader {
		display: none;
	}
	.leaving {
		clip-path: inset(0 0 100% 0);
	}
	.leaving .mark {
		transform: translateY(-40px);
		opacity: 0;
	}
	.mark {
		display: grid;
		justify-items: center;
		gap: 14px;
		transition:
			transform 0.9s var(--ease-in-out),
			opacity 0.6s var(--ease-std);
	}
	.mark :global(.emblem) {
		width: clamp(96px, 14vw, 140px);
	}
	/* Symmetric lockup: the Tamil word is letter-spaced and the English wordmark
	   sized so both are the same width (3.936em). With equal outer columns the
	   line is centred on the page and the kolam sits under the emblem's star. */
	.names {
		--ls: 0.22em;
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		gap: clamp(12px, 1.6vw, 18px);
		margin-top: clamp(20px, 2.4vw, 28px);
		font-size: clamp(1.75rem, 2.4vw, 2rem);
		color: var(--ivory);
	}
	.name {
		justify-self: end;
		/* Cancel the trailing letter-space so the visible word is what gets measured. */
		margin: 0 calc(-1 * var(--ls)) 0 0;
		font-size: 1em;
		letter-spacing: var(--ls);
		line-height: 1;
		/* Tamil glyphs sit high on their line box; nudge onto the shared centre line. */
		padding-top: 0.12em;
		opacity: 0;
		animation: up 0.8s 1.35s var(--ease-out) forwards;
	}
	.knot {
		width: clamp(22px, 2.6vw, 28px);
		height: auto;
		overflow: visible;
		flex: none;
	}
	.knot path {
		fill: none;
		stroke: var(--gold);
		stroke-width: 1.3;
		stroke-linejoin: round;
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
		animation: draw 1s 1.5s var(--ease-in-out) forwards;
	}
	.knot circle {
		fill: var(--star);
		opacity: 0;
		transform-box: fill-box;
		transform-origin: center;
		animation: pop 0.5s 2s var(--ease-out) forwards;
	}
	.mark :global(.name-en) {
		justify-self: start;
		/* 3.936em wide at the wordmark's 8.523:1 ratio, matching தாவரம். */
		height: 0.4618em;
		width: auto;
		opacity: 0;
		animation: up 0.8s 1.65s var(--ease-out) forwards;
	}
	.sub {
		margin: 0;
		font-size: 0.7rem;
		letter-spacing: 0.32em;
		text-transform: uppercase;
		color: var(--on-ink-60);
		opacity: 0;
		animation: up 0.8s 1.85s var(--ease-out) forwards;
	}
	@keyframes draw {
		to {
			stroke-dashoffset: 0;
		}
	}
	@keyframes pop {
		from {
			opacity: 0;
			transform: scale(0.2);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}
	@keyframes up {
		from {
			opacity: 0;
			transform: translateY(12px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}
	@keyframes failsafe {
		to {
			opacity: 0;
			visibility: hidden;
		}
	}
</style>
