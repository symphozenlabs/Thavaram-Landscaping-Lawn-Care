<script lang="ts">
	import type { PageProps } from './$types';
	import { PUBLIC_SITE_URL } from '$app/env/public';
	import { getI18n } from '#lib/i18n/index.ts';
	import { reveal } from '#lib/motion/attachments.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Button from '#lib/components/Button.svelte';
	import Heading from '#lib/components/Heading.svelte';
	import Eyebrow from '#lib/components/Eyebrow.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import ServicesList from '#lib/components/ServicesList.svelte';
	import ContactBand from '#lib/components/ContactBand.svelte';
	import Kolam from '#lib/components/Kolam.svelte';

	let { data }: PageProps = $props();
	const i18n = getI18n();
	const service = $derived(data.service);
	const settings = $derived(data.content.settings);
	const features = $derived(i18n.ll(service.features));
	const waText = $derived(encodeURIComponent(`${i18n.t.contact.whatsappMessage} (${i18n.l(service.title)})`));

	const jsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: i18n.l(service.title),
		description: i18n.l(service.summary),
		serviceType: i18n.l(service.title),
		areaServed: ['Salem', 'Tamil Nadu'],
		provider: { '@id': `${PUBLIC_SITE_URL}/#business` },
		url: `${PUBLIC_SITE_URL}${i18n.href(`/services/${service.slug}`)}`
	});
</script>

<Seo title={i18n.l(service.title)} description={i18n.l(service.summary)} image={service.image.src} {jsonLd} />

{#key service.slug}
	<PageHero
		id="service-title"
		eyebrow="{i18n.t.services.serviceLabel} {String(data.index + 1).padStart(2, '0')} · {i18n.l(service.subtitle)}"
		title={i18n.l(service.title)}
		lede={i18n.l(service.summary)}
		image={service.image}
		crumbs={[{ label: i18n.t.nav.services, href: i18n.href('/services') }, { label: i18n.l(service.title) }]}
		kolamSeed={3 + data.index * 4}
	>
		<Button href={i18n.href('/contact')} size="lg" icon="arrow-up-right">{i18n.t.services.cta}</Button>
		<Button href="https://wa.me/{settings.whatsapp}?text={waText}" external variant="ghost" size="lg" icon="whatsapp">
			{i18n.t.common.whatsapp}
		</Button>
	</PageHero>
{/key}

<section class="detail theme-cream pulli sheet section" aria-labelledby="approach-title">
	<div class="shell grid">
		<div class="approach">
			<Eyebrow>{i18n.t.services.approach}</Eyebrow>
			<p id="approach-title" class="body-text" {@attach reveal()}>{i18n.l(service.body)}</p>
			<div class="knot" aria-hidden="true">
				<Kolam cols={5} shape="diamond" seed={data.index + 2} draw="inview" duration={2.4} strokeWidth={1.6} dotRadius={1.8} />
			</div>
		</div>
		<div class="includes">
			<h2 class="label inc-label">{i18n.t.services.includes}</h2>
			<ol class="features" {@attach reveal({ stagger: true })}>
				{#each features as feature, i (feature)}
					<li>
						<span class="f-num num">{String(i + 1).padStart(2, '0')}</span>
						<span class="f-text">{feature}</span>
					</li>
				{/each}
			</ol>
		</div>
	</div>
</section>

{#if data.related.length}
	<section class="related theme-ink section sheet" aria-labelledby="related-title">
		<div class="shell">
			<header class="rel-head">
				<div>
					<Eyebrow>{i18n.t.projects.eyebrow}</Eyebrow>
					<Heading id="related-title" class="h2" text={i18n.t.services.relatedWork} />
				</div>
				<Button href={i18n.href('/projects')} variant="ghost">{i18n.t.projects.viewAll}</Button>
			</header>
			<ul class="cards" {@attach reveal({ stagger: true })}>
				{#each data.related as project, i (project.slug)}
					<li><ProjectCard {project} index={i} shape={i === 1 ? 'arch' : 'tall'} sizes="(max-width: 900px) 90vw, 30vw" /></li>
				{/each}
			</ul>
		</div>
	</section>
{/if}

<section class="others theme-cream pulli section sheet" aria-labelledby="others-title">
	<div class="shell others-grid">
		<header>
			<Eyebrow>{i18n.t.services.eyebrow}</Eyebrow>
			<Heading id="others-title" class="h2" text={i18n.t.services.more} />
		</header>
		<ServicesList services={data.others} />
	</div>
</section>

<ContactBand settings={settings} />

<style>
	.grid {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
		gap: clamp(48px, 7vw, 128px);
		align-items: start;
	}
	.approach {
		display: grid;
		gap: 28px;
		position: sticky;
		top: calc(var(--header-h) + 40px);
	}
	.body-text {
		font-family: var(--font-display);
		font-weight: 300;
		font-size: calc(clamp(1.5rem, 2.4vw, 2.3rem) * (0.3 + var(--display-scale) * 0.7));
		line-height: 1.38;
		letter-spacing: -0.01em;
		text-wrap: pretty;
	}
	:global(:root:lang(ta)) .body-text {
		line-height: 1.75;
	}
	.knot {
		width: 140px;
		--kolam-color: var(--kolam);
		--kolam-dot: rgb(122 74 43 / 0.7);
	}
	.inc-label {
		color: var(--kolam);
		padding-bottom: 18px;
		border-bottom: 1px solid var(--line-cream);
	}
	.features li {
		display: grid;
		grid-template-columns: 44px 1fr;
		align-items: baseline;
		padding-block: 18px;
		border-bottom: 1px solid var(--line-cream);
	}
	.f-num {
		font-size: 0.78rem;
		letter-spacing: 0.12em;
		color: var(--kolam);
	}
	.f-text {
		font-size: 1.08rem;
	}
	.rel-head {
		display: flex;
		align-items: end;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 24px;
		margin-bottom: clamp(40px, 5vw, 72px);
	}
	.rel-head :global(.h2) {
		margin-top: 18px;
	}
	.cards {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(20px, 2.6vw, 40px);
		align-items: end;
	}
	.others-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr);
		gap: clamp(40px, 6vw, 112px);
		align-items: start;
	}
	.others-grid header {
		position: sticky;
		top: calc(var(--header-h) + 32px);
	}
	.others-grid :global(.h2) {
		margin-top: 18px;
	}
	@media (max-width: 900px) {
		.grid,
		.others-grid,
		.cards {
			grid-template-columns: 1fr;
		}
		.approach,
		.others-grid header {
			position: static;
		}
	}
</style>
