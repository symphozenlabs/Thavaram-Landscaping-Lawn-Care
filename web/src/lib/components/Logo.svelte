<script lang="ts">
	import { FLIP, VIEWBOX, emblemGold, emblemStar, tagline, wordmark } from './logo-paths.ts';

	type Props = {
		variant?: 'emblem' | 'inline' | 'stacked' | 'wordmark';
		/** Draw-on animation for the emblem strokes (used by the preloader). */
		drawing?: boolean;
		class?: string;
		title?: string;
	};

	let { variant = 'inline', drawing = false, class: className = '', title }: Props = $props();
</script>

{#snippet emblem()}
	<g class="emblem" class:drawing>
		{#each emblemGold as d, i (i)}
			<path class="gold" transform={FLIP} {d} pathLength="1" />
		{/each}
		{#each emblemStar as d, i (i)}
			<path class="star" transform={FLIP} {d} />
		{/each}
	</g>
{/snippet}

{#snippet word()}
	<g class="word">
		{#each wordmark as g, i (i)}
			<path d={g.d} transform={g.transform} />
		{/each}
	</g>
{/snippet}

{#if variant === 'emblem'}
	<svg class="logo {className}" viewBox={VIEWBOX.emblem} role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'}>
		{#if title}<title>{title}</title>{/if}
		{@render emblem()}
	</svg>
{:else if variant === 'wordmark'}
	<svg class="logo {className}" viewBox={VIEWBOX.wordmark} role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'}>
		{#if title}<title>{title}</title>{/if}
		{@render word()}
	</svg>
{:else if variant === 'stacked'}
	<svg class="logo {className}" viewBox={VIEWBOX.stacked} role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'}>
		{#if title}<title>{title}</title>{/if}
		{@render emblem()}
		{@render word()}
		<g class="word tag">
			{#each tagline as d, i (i)}
				<path transform={FLIP} {d} />
			{/each}
		</g>
	</svg>
{:else}
	<span class="inline {className}" role={title ? 'img' : undefined} aria-label={title}>
		<svg class="mark" viewBox={VIEWBOX.emblem} aria-hidden="true">{@render emblem()}</svg>
		<svg class="type" viewBox={VIEWBOX.wordmark} aria-hidden="true">{@render word()}</svg>
	</span>
{/if}

<style>
	.logo {
		overflow: visible;
	}
	.gold {
		fill: var(--logo-gold, var(--gold));
	}
	.star {
		fill: var(--logo-star, var(--star));
	}
	.word path {
		fill: var(--logo-ink, currentColor);
	}
	.inline {
		display: inline-flex;
		align-items: center;
		gap: 0.7em;
		height: 1em;
	}
	.inline .mark {
		height: 1.9em;
		width: auto;
	}
	.inline .type {
		height: 0.62em;
		width: auto;
	}

	/* Draw-on: trace the lotus outline, then flood it with gold. */
	.drawing .gold {
		fill: transparent;
		stroke: var(--gold);
		stroke-width: 7;
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
		animation:
			trace 1.5s var(--ease-in-out) forwards,
			flood 0.6s 1.25s var(--ease-out) forwards;
	}
	.drawing .gold:nth-child(2) {
		animation-delay: 0.12s, 1.35s;
	}
	.drawing .gold:nth-child(3) {
		animation-delay: 0.24s, 1.45s;
	}
	.drawing .star {
		opacity: 0;
		transform-box: fill-box;
		transform-origin: center;
		animation: star 0.7s 1.45s var(--ease-out) forwards;
	}
	@media (prefers-reduced-motion: reduce) {
		.drawing .gold {
			fill: var(--gold);
			stroke: none;
			animation: none;
		}
		.drawing .star {
			opacity: 1;
			animation: none;
		}
	}
	@keyframes trace {
		to {
			stroke-dashoffset: 0;
		}
	}
	@keyframes flood {
		to {
			fill: var(--gold);
			stroke-width: 0;
		}
	}
	@keyframes star {
		from {
			opacity: 0;
			transform: scale(0.2) rotate(-60deg);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}
</style>
