<script lang="ts">
	import type { Picture } from '#lib/content/types.ts';
	import { getI18n } from '#lib/i18n/index.ts';

	type Props = {
		image: Picture;
		sizes?: string;
		eager?: boolean;
		class?: string;
		/** Override alt (e.g. "" when purely decorative next to a caption). */
		alt?: string;
		fit?: 'cover' | 'contain';
	};

	let { image, sizes = '100vw', eager = false, class: className = '', alt, fit = 'cover' }: Props = $props();
	const i18n = getI18n();
	let loaded = $state(false);

	function onload() {
		loaded = true;
	}
	// Cached images may already be complete before hydration attaches onload.
	function check(node: HTMLImageElement) {
		if (node.complete && node.naturalWidth) loaded = true;
	}
</script>

<img
	{@attach check}
	class="pic {className}"
	class:loaded
	src={image.src}
	srcset={image.srcset}
	{sizes}
	width={image.width}
	height={image.height}
	alt={alt ?? i18n.l(image.alt)}
	loading={eager ? 'eager' : 'lazy'}
	fetchpriority={eager ? 'high' : undefined}
	decoding="async"
	style:object-position={image.position}
	style:object-fit={fit}
	{onload}
/>

<style>
	.pic {
		width: 100%;
		height: 100%;
		object-fit: cover;
		background: var(--ink-raised);
		transition:
			opacity 0.9s var(--ease-out),
			transform 1.6s var(--ease-out),
			filter 0.9s var(--ease-out);
	}
	:global(html[data-motion='ready']) .pic:not(.loaded) {
		opacity: 0;
		transform: scale(1.04);
	}
</style>
