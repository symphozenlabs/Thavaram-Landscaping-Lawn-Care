<script lang="ts">
	import type { PageProps } from './$types';
	import { getI18n, otherLocale, l } from '#lib/i18n/index.ts';
	import { reveal, parallax } from '#lib/motion/attachments.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import Button from '#lib/components/Button.svelte';
	import Process from '#lib/components/home/Process.svelte';
	import ContactBand from '#lib/components/ContactBand.svelte';
	import KolamBand from '#lib/components/KolamBand.svelte';

	let { data }: PageProps = $props();
	const i18n = getI18n();
	const services = $derived([...data.content.services].sort((a, b) => a.order - b.order));
	const other = $derived(otherLocale(i18n.lang));
</script>

<Seo title={i18n.t.services.pageTitle} description={i18n.t.services.intro} />

<PageHero
	eyebrow={i18n.t.services.eyebrow}
	title={i18n.t.services.title}
	lede={i18n.t.services.pageIntro}
	crumbs={[{ label: i18n.t.nav.services }]}
	kolamSeed={9}
/>

<section class="chapters theme-cream pulli sheet" aria-label={i18n.t.nav.services}>
	<div class="shell">
		{#each services as service, i (service.slug)}
			<article class="chapter" class:flip={i % 2 === 1} aria-labelledby="svc-{service.slug}">
				<a class="media" href={i18n.href(`/services/${service.slug}`)} tabindex="-1" aria-hidden="true" data-cursor={i18n.t.common.view} {@attach reveal()}>
					<div class="media-inner" {@attach parallax(0.12, { scale: 1.08 })}>
						<Picture image={service.image} sizes="(max-width: 900px) 92vw, 44vw" />
					</div>
				</a>
				<div class="body" {@attach reveal({ delay: 0.1 })}>
					<span class="index num">{String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span>
					<h2 class="h2 title" id="svc-{service.slug}">
						<a href={i18n.href(`/services/${service.slug}`)}>{i18n.l(service.title)}</a>
					</h2>
					<p class="alt" lang={other}>{l(service.title, other)}</p>
					<p class="summary">{i18n.l(service.summary)}</p>
					<ul class="chips">
						{#each i18n.ll(service.features).slice(0, 5) as feature (feature)}
							<li>{feature}</li>
						{/each}
						{#if i18n.ll(service.features).length > 5}
							<li class="more">+{i18n.ll(service.features).length - 5}</li>
						{/if}
					</ul>
					<Button href={i18n.href(`/services/${service.slug}`)} variant="dark">{i18n.l(service.title)}</Button>
				</div>
			</article>
			{#if i < services.length - 1}
				<div class="divider" aria-hidden="true"></div>
			{/if}
		{/each}
	</div>
	<div class="band-wrap">
		<KolamBand cols={40} seed={14} />
	</div>
</section>

<Process />
<ContactBand settings={data.content.settings} />

<style>
	.chapters {
		padding-block: clamp(80px, 10vw, 152px) clamp(40px, 6vw, 80px);
	}
	.chapter {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		align-items: center;
		gap: clamp(32px, 6vw, 112px);
	}
	.chapter.flip .media {
		order: 2;
	}
	.media {
		position: relative;
		display: block;
		aspect-ratio: 4 / 3.4;
		border-radius: var(--radius);
		overflow: hidden;
		background: var(--cream-deep);
	}
	.flip .media {
		border-radius: 999px 999px var(--radius) var(--radius);
		aspect-ratio: 4 / 4.4;
		max-width: 520px;
		justify-self: end;
		width: 100%;
	}
	.media-inner {
		position: absolute;
		inset: -6% 0;
	}
	.media :global(img) {
		transition: transform 1.2s var(--ease-out);
	}
	.media:hover :global(img) {
		transform: scale(1.04);
	}
	.body {
		display: grid;
		gap: 18px;
		justify-items: start;
	}
	.index {
		font-size: 0.8rem;
		letter-spacing: 0.18em;
		color: var(--kolam);
	}
	.title a {
		background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
		transition: background-size 0.6s var(--ease-out);
	}
	.title a:hover {
		background-size: 100% 1px;
	}
	.alt {
		font-family: var(--font-display);
		font-size: 1.15rem;
		color: var(--kolam);
		margin-top: -6px;
	}
	.alt:lang(ta) {
		font-family: var(--font-tamil-display);
		font-size: 1rem;
	}
	.summary {
		font-size: clamp(1.02rem, 1.2vw, 1.16rem);
		line-height: 1.65;
		color: var(--muted-dark);
		max-width: 32rem;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		max-width: 34rem;
		margin-bottom: 8px;
	}
	.chips li {
		padding: 7px 14px;
		border: 1px solid var(--line-cream);
		border-radius: 999px;
		font-size: 0.84rem;
		background: rgb(255 255 255 / 0.35);
	}
	.chips .more {
		color: var(--kolam);
		border-color: rgb(122 74 43 / 0.35);
	}
	.divider {
		height: 1px;
		margin-block: clamp(64px, 8vw, 120px);
		background: linear-gradient(90deg, transparent, var(--line-cream) 20%, var(--line-cream) 80%, transparent);
	}
	.band-wrap {
		margin-top: clamp(72px, 9vw, 128px);
		--kolam-color: rgb(122 74 43 / 0.55);
		--kolam-dot: rgb(122 74 43 / 0.5);
	}
	@media (max-width: 900px) {
		.chapter {
			grid-template-columns: 1fr;
		}
		.chapter.flip .media {
			order: 0;
		}
		.flip .media {
			justify-self: stretch;
			max-width: none;
		}
	}
</style>
