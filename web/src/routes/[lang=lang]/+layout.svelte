<script lang="ts">
	import { onMount } from 'svelte';
	import type { LayoutProps } from './$types';
	import { setI18n } from '#lib/i18n/index.ts';
	import { startSmoothScroll } from '#lib/motion/index.ts';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Preloader from '#lib/components/Preloader.svelte';
	import RouteCurtain from '#lib/components/RouteCurtain.svelte';
	import WhatsAppFab from '#lib/components/WhatsAppFab.svelte';

	let { data, children }: LayoutProps = $props();
	const i18n = setI18n(
		() => data.lang,
		() => data.content.text
	);

	// Keep <html lang> correct during client-side language switches.
	$effect(() => {
		document.documentElement.lang = i18n.lang;
	});

	onMount(() => {
		document.documentElement.dataset.motion = 'ready';
		return startSmoothScroll();
	});
</script>

<a class="skip-link" href="#main">{i18n.t.a11y.skip}</a>
<Preloader />
<Header settings={data.content.settings} />

<main id="main" tabindex="-1">
	{@render children()}
</main>

<Footer settings={data.content.settings} />
<WhatsAppFab settings={data.content.settings} />
<RouteCurtain />
<div class="grain" aria-hidden="true"></div>
