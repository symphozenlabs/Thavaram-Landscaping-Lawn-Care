<!--
	First-visit intro: the lotus emblem traces itself, தாவரம் appears, and the
	curtain lifts. Skipped for the rest of the session. Fail-safes: a CSS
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
		const t1 = setTimeout(() => (leaving = true), 2100);
		const t2 = setTimeout(() => (intro.done = true), 2350);
		const t3 = setTimeout(() => (gone = true), 3200);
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
			<p class="name tamil">தாவரம்</p>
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
		animation: failsafe 0.6s 4s forwards;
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
	.name {
		margin-top: 10px;
		font-size: 1.6rem;
		color: var(--ivory);
		opacity: 0;
		animation: up 0.8s 1.4s var(--ease-out) forwards;
	}
	.sub {
		font-size: 0.7rem;
		letter-spacing: 0.32em;
		text-transform: uppercase;
		color: var(--on-ink-60);
		opacity: 0;
		animation: up 0.8s 1.55s var(--ease-out) forwards;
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
