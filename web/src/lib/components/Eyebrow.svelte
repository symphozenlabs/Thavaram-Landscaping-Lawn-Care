<!-- Section label: a small 4-dot kolam knot + text. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	let { children, class: className = '' }: { children: Snippet; class?: string } = $props();
</script>

<p class="eyebrow label {className}">
	<svg viewBox="-12 -12 24 24" aria-hidden="true">
		<path d="M0 -8 C4 -8 4 -4 0 0 C-4 4 -4 8 0 8 C4 8 4 4 0 0 C-4 -4 -4 -8 0 -8Z M-8 0 C-8 -4 -4 -4 0 0 C4 4 8 4 8 0 C8 -4 4 -4 0 0 C-4 4 -8 4 -8 0Z" />
	</svg>
	<span>{@render children()}</span>
</p>

<style>
	.eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		color: var(--eyebrow-color, var(--gold));
	}
	:global(.theme-cream) .eyebrow {
		color: var(--kolam);
	}
	svg {
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.4;
		flex: none;
	}
</style>
