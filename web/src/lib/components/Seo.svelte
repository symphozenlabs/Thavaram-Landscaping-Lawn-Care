<script lang="ts">
	import { page } from '$app/state';
	import { PUBLIC_SITE_URL } from '$app/env/public';
	import { delocalizePath, getI18n, localeTags, localizePath, locales, otherLocale } from '#lib/i18n/index.ts';

	type Props = {
		title?: string;
		description?: string;
		image?: string;
		type?: 'website' | 'article';
		jsonLd?: Record<string, unknown> | Record<string, unknown>[];
	};

	let { title, description, image = '/og.jpg', type = 'website', jsonLd }: Props = $props();
	const i18n = getI18n();

	const path = $derived(delocalizePath(page.url.pathname));
	const fullTitle = $derived(title ? `${title} · ${i18n.t.meta.titleSuffix}` : i18n.t.meta.homeTitle);
	const desc = $derived(description ?? i18n.t.meta.description);
	const canonical = $derived(PUBLIC_SITE_URL + localizePath(path, i18n.lang));
	const img = $derived(image.startsWith('http') ? image : PUBLIC_SITE_URL + image);
	const ld = $derived(jsonLd ? JSON.stringify(jsonLd).replace(/</g, '\\u003c') : null);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={desc} />
	<link rel="canonical" href={canonical} />
	{#each locales as loc (loc)}
		<link rel="alternate" hreflang={localeTags[loc]} href={PUBLIC_SITE_URL + localizePath(path, loc)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={PUBLIC_SITE_URL + localizePath(path, 'en')} />

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={i18n.t.meta.siteName} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={desc} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={img} />
	<meta property="og:locale" content={localeTags[i18n.lang].replace('-', '_')} />
	<meta property="og:locale:alternate" content={localeTags[otherLocale(i18n.lang)].replace('-', '_')} />
	<meta name="twitter:card" content="summary_large_image" />

	{#if ld}
		{@html `<script type="application/ld+json">${ld}</script>`}
	{/if}
</svelte:head>
