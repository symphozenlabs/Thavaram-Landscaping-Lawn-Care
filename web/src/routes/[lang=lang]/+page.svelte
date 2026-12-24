<script lang="ts">
	import type { PageProps } from './$types';
	import { PUBLIC_SITE_URL } from '$app/env/public';
	import { getI18n } from '#lib/i18n/index.ts';
	import { reveal } from '#lib/motion/attachments.ts';
	import Seo from '#lib/components/Seo.svelte';
	import Hero from '#lib/components/home/Hero.svelte';
	import Manifesto from '#lib/components/home/Manifesto.svelte';
	import ProjectsRail from '#lib/components/home/ProjectsRail.svelte';
	import Process from '#lib/components/home/Process.svelte';
	import Trust from '#lib/components/home/Trust.svelte';
	import ServicesList from '#lib/components/ServicesList.svelte';
	import BeforeAfter from '#lib/components/BeforeAfter.svelte';
	import ContactBand from '#lib/components/ContactBand.svelte';
	import Heading from '#lib/components/Heading.svelte';
	import Eyebrow from '#lib/components/Eyebrow.svelte';
	import Button from '#lib/components/Button.svelte';

	let { data }: PageProps = $props();
	const i18n = getI18n();
	const content = $derived(data.content);
	const featured = $derived(content.projects.filter((p) => p.featured).slice(0, 6));

	const jsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
		'@id': `${PUBLIC_SITE_URL}/#business`,
		name: 'Thavaram Landscaping & Lawn Care',
		alternateName: 'தாவரம்',
		description: i18n.t.meta.description,
		url: `${PUBLIC_SITE_URL}/${i18n.lang}`,
		image: `${PUBLIC_SITE_URL}/og.jpg`,
		logo: `${PUBLIC_SITE_URL}/favicon.svg`,
		telephone: content.settings.phone,
		email: content.settings.email,
		address: {
			'@type': 'PostalAddress',
			streetAddress: 'Service Road 1503, near Shankar Theatre, Omalur Main Road, Jagir Ammapalayam',
			addressLocality: 'Salem',
			addressRegion: 'Tamil Nadu',
			postalCode: '636302',
			addressCountry: 'IN'
		},
		areaServed: ['Salem', 'Tamil Nadu'],
		sameAs: [content.settings.instagram],
		knowsLanguage: ['en', 'ta']
	});
</script>

<Seo {jsonLd} />

<Hero settings={content.settings} image={content.images.heroImage} />
<Manifesto />

<section class="services theme-cream pulli section sheet" aria-labelledby="services-title">
	<div class="shell grid">
		<header class="head">
			<div class="sticky">
				<Eyebrow>{i18n.t.services.eyebrow}</Eyebrow>
				<Heading id="services-title" class="h2" text={i18n.t.services.title} />
				<p class="lede" {@attach reveal()}>{i18n.t.services.intro}</p>
				<div {@attach reveal({ delay: 0.1 })}>
					<Button href={i18n.href('/services')} variant="dark">{i18n.t.common.allServices}</Button>
				</div>
			</div>
		</header>
		<ServicesList services={content.services} />
	</div>
</section>

{#if content.transformation}
	<section class="transform theme-ink section sheet" aria-labelledby="ba-title">
		<div class="shell">
			<header class="ba-head">
				<div>
					<Eyebrow>{i18n.t.beforeAfter.eyebrow}</Eyebrow>
					<Heading id="ba-title" class="h2" text={i18n.t.beforeAfter.title} />
				</div>
				<p class="lede" {@attach reveal()}>{i18n.t.beforeAfter.text}</p>
			</header>
			<div {@attach reveal()}>
				<BeforeAfter before={content.transformation.before} after={content.transformation.after} />
			</div>
		</div>
	</section>
{/if}

<ProjectsRail projects={featured} />
<Process />
<Trust clients={content.clients} testimonials={content.testimonials} settings={content.settings} google={data.googleReviews} />
<ContactBand settings={content.settings} />

<style>
	.services .grid {
		display: grid;
		grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
		gap: clamp(40px, 6vw, 112px);
		align-items: start;
	}
	.sticky {
		position: sticky;
		top: calc(var(--header-h) + 32px);
		display: grid;
		gap: 24px;
		justify-items: start;
	}
	.ba-head {
		display: grid;
		grid-template-columns: 1.1fr 0.9fr;
		align-items: end;
		gap: 40px;
		margin-bottom: clamp(40px, 5vw, 72px);
	}
	.ba-head :global(.h2) {
		margin-top: 18px;
	}
	@media (max-width: 900px) {
		.services .grid,
		.ba-head {
			grid-template-columns: 1fr;
		}
		.sticky {
			position: static;
		}
	}
</style>
