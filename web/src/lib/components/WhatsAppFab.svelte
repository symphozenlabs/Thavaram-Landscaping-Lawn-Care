<script lang="ts">
	import { getI18n } from '#lib/i18n/index.ts';
	import type { SiteSettings } from '#lib/content/types.ts';
	import Icon from './Icon.svelte';

	let { settings }: { settings: SiteSettings } = $props();
	const i18n = getI18n();
	const href = $derived(`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(i18n.t.contact.whatsappMessage)}`);

	let visible = $state(false);
</script>

<svelte:window onscroll={() => (visible = window.scrollY > 600)} />

<a class="fab" class:visible {href} target="_blank" rel="noopener noreferrer" aria-label="{i18n.t.common.whatsapp} — {i18n.t.a11y.external}" data-cursor-hide>
	<Icon name="whatsapp" size={24} />
</a>

<style>
	.fab {
		position: fixed;
		right: max(18px, env(safe-area-inset-right));
		bottom: max(18px, env(safe-area-inset-bottom));
		z-index: 80;
		display: grid;
		place-items: center;
		width: 58px;
		height: 58px;
		border-radius: 50%;
		background: var(--gold);
		color: var(--ink);
		box-shadow: 0 12px 32px -8px rgb(0 0 0 / 0.5);
		transform: translateY(140%) scale(0.8);
		transition:
			transform 0.6s var(--ease-out),
			background-color 0.3s;
	}
	.fab.visible {
		transform: none;
	}
	.fab:hover {
		background: var(--gold-soft);
	}
</style>
