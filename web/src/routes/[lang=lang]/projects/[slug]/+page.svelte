<script lang="ts">
	import type { PageProps } from './$types';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { PUBLIC_SITE_URL } from '$app/env/public';
	import { getI18n } from '#lib/i18n/index.ts';
	import { gsap, reducedMotion } from '#lib/motion/index.ts';
	import { reveal } from '#lib/motion/attachments.ts';
	import type { Picture as Pic } from '#lib/content/types.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import BeforeAfter from '#lib/components/BeforeAfter.svelte';
	import Button from '#lib/components/Button.svelte';
	import Eyebrow from '#lib/components/Eyebrow.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Lightbox from '#lib/components/Lightbox.svelte';
	import Kolam from '#lib/components/Kolam.svelte';

	let { data }: PageProps = $props();
	const i18n = getI18n();
	const project = $derived(data.project);
	const next = $derived(data.next);
	const scope = $derived(i18n.ll(project.scope));
	const images = $derived<Pic[]>([project.cover, ...project.gallery]);

	function open(i: number) {
		goto(page.url.href, { state: { lightbox: i }, shallow: true });
	}

	/** The cover opens from a framed inset to full width as it scrolls in. */
	function unveil(node: HTMLElement) {
		if (reducedMotion()) return;
		const tween = gsap.fromTo(
			node,
			{ clipPath: 'inset(10% 7% 0% 7% round 28px)' },
			{
				clipPath: 'inset(0% 0% 0% 0% round 28px)',
				ease: 'none',
				scrollTrigger: { trigger: node, start: 'top 90%', end: 'top 25%', scrub: 0.6 }
			}
		);
		const img = node.querySelector('.cover-img');
		const drift = img
			? gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: node, start: 'top bottom', end: 'bottom top', scrub: true } })
			: null;
		return () => {
			tween.scrollTrigger?.kill();
			tween.kill();
			drift?.scrollTrigger?.kill();
			drift?.kill();
		};
	}

	const jsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'CreativeWork',
		name: i18n.l(project.title),
		description: i18n.l(project.summary),
		image: project.cover.src.startsWith('http') ? project.cover.src : PUBLIC_SITE_URL + project.cover.src,
		locationCreated: { '@type': 'Place', name: i18n.l(project.location) },
		creator: { '@id': `${PUBLIC_SITE_URL}/#business` },
		inLanguage: i18n.lang
	});
</script>

<Seo title={i18n.l(project.title)} description={i18n.l(project.summary)} image={project.cover.src} type="article" {jsonLd} />

{#key project.slug}
	<PageHero
		id="project-title"
		eyebrow="{i18n.t.projects.categories[project.category]} · {i18n.l(project.location)}"
		title={i18n.l(project.title)}
		crumbs={[{ label: i18n.t.nav.projects, href: i18n.href('/projects') }, { label: i18n.l(project.title) }]}
		kolamSeed={30 + data.index * 3}
	/>

	<section class="cover-wrap theme-ink" aria-label={i18n.t.projects.gallery}>
		<div class="shell">
			<button class="cover" onclick={() => open(0)} data-cursor={i18n.t.common.view} aria-label="{i18n.t.common.view}: {i18n.l(project.cover.alt)}" {@attach unveil}>
				<div class="cover-img">
					<Picture image={project.cover} eager sizes="(max-width: 1440px) 94vw, 1360px" />
				</div>
			</button>
		</div>
	</section>
{/key}

<section class="facts theme-cream pulli section sheet" aria-labelledby="brief-title">
	<div class="shell facts-grid">
		<div class="brief">
			<Eyebrow>{i18n.t.projects.brief}</Eyebrow>
			<p id="brief-title" class="brief-text" {@attach reveal()}>{i18n.l(project.summary)}</p>
			<div {@attach reveal({ delay: 0.1 })}>
				<Button href={i18n.href('/contact')} variant="dark" icon="arrow-up-right">{i18n.t.services.cta}</Button>
			</div>
		</div>
		<dl class="meta" {@attach reveal({ stagger: true })}>
			<div>
				<dt class="label">{i18n.t.projects.location}</dt>
				<dd>{i18n.l(project.location)}</dd>
			</div>
			<div>
				<dt class="label">{i18n.t.projects.sector}</dt>
				<dd>{i18n.t.projects.categories[project.category]}</dd>
			</div>
			{#if scope.length}
				<div>
					<dt class="label">{i18n.t.projects.scope}</dt>
					<dd>
						<ul class="scope">
							{#each scope as item (item)}<li>{item}</li>{/each}
						</ul>
					</dd>
				</div>
			{/if}
		</dl>
	</div>

	{#if project.before && project.after}
		<div class="shell ba">
			<h2 class="label ba-label">{i18n.t.projects.transformation}</h2>
			<div {@attach reveal()}>
				<BeforeAfter before={project.before} after={project.after} />
			</div>
		</div>
	{/if}

	{#if project.gallery.length}
		<div class="shell gallery-wrap">
			<h2 class="label ba-label">{i18n.t.projects.gallery}</h2>
			<ul class="gallery" style:--cols={Math.max(2, Math.min(3, project.gallery.length))} {@attach reveal({ stagger: true })}>
				{#each project.gallery as image, i (image.src)}
					<li>
						<button class="thumb" onclick={() => open(i + 1)} data-cursor={i18n.t.common.view} aria-label="{i18n.t.common.view}: {i18n.l(image.alt)}">
							<Picture {image} sizes="(max-width: 760px) 92vw, 33vw" />
						</button>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</section>

<section class="next theme-ink sheet" aria-label={i18n.t.projects.nextProject}>
	<a class="next-link shell" href={i18n.href(`/projects/${next.slug}`)} data-cursor={i18n.t.common.view}>
		<div class="next-kolam" aria-hidden="true">
			<Kolam cols={7} shape="diamond" seed={data.index + 40} draw="inview" duration={2.6} strokeWidth={1.4} dotRadius={1.6} />
		</div>
		<span class="label next-label">{i18n.t.projects.nextProject} · {String(((data.index + 1) % data.total) + 1).padStart(2, '0')}</span>
		<span class="next-title">{i18n.l(next.title)}</span>
		<span class="next-loc">{i18n.l(next.location)}</span>
		<span class="next-media" aria-hidden="true">
			<Picture image={next.cover} alt="" sizes="320px" />
		</span>
		<span class="next-arrow" aria-hidden="true"><Icon name="arrow-up-right" size={26} /></span>
	</a>
</section>

{#if page.state.lightbox !== undefined}
	<Lightbox {images} index={Math.min(page.state.lightbox, images.length - 1)} onclose={() => history.back()} onnav={(i) => goto(page.url.href, { state: { lightbox: i }, shallow: true, replace: true })} />
{/if}

<style>
	.cover-wrap {
		padding-bottom: clamp(96px, 10vw, 160px);
		margin-top: calc(clamp(48px, 7vw, 112px) * -1);
	}
	.cover {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		position: relative;
		overflow: hidden;
		border-radius: 28px;
		background: var(--ink-raised);
		cursor: zoom-in;
	}
	.cover-img {
		position: absolute;
		inset: 0;
		will-change: transform;
	}
	.facts-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
		gap: clamp(48px, 7vw, 128px);
		align-items: start;
	}
	.brief {
		display: grid;
		gap: 28px;
		justify-items: start;
	}
	.brief-text {
		font-family: var(--font-display);
		font-weight: 300;
		font-size: calc(clamp(1.6rem, 2.8vw, 2.7rem) * (0.3 + var(--display-scale) * 0.7));
		line-height: 1.3;
		letter-spacing: -0.01em;
		text-wrap: pretty;
	}
	:global(:root:lang(ta)) .brief-text {
		line-height: 1.7;
	}
	.meta {
		display: grid;
		border-top: 1px solid var(--line-cream);
	}
	.meta > div {
		display: grid;
		grid-template-columns: 120px 1fr;
		gap: 16px;
		padding-block: 20px;
		border-bottom: 1px solid var(--line-cream);
	}
	.meta dt {
		color: var(--kolam);
		padding-top: 3px;
	}
	.scope {
		display: grid;
		gap: 8px;
	}
	.scope li::before {
		content: '';
		display: inline-block;
		width: 6px;
		height: 6px;
		margin-right: 12px;
		rotate: 45deg;
		border: 1px solid var(--kolam);
		vertical-align: 2px;
	}
	.ba,
	.gallery-wrap {
		margin-top: clamp(80px, 9vw, 140px);
	}
	.ba-label {
		color: var(--kolam);
		margin-bottom: 24px;
	}
	.gallery {
		display: grid;
		grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr));
		gap: clamp(12px, 1.6vw, 24px);
	}
	.thumb {
		display: block;
		width: 100%;
		position: relative;
		aspect-ratio: 4 / 5;
		border-radius: 20px;
		overflow: hidden;
		cursor: zoom-in;
		background: var(--cream-deep);
	}
	.thumb :global(img) {
		transition: transform 1s var(--ease-out);
	}
	.thumb:hover :global(img) {
		transform: scale(1.05);
	}

	/* Next project */
	.next {
		overflow: hidden;
	}
	.next-link {
		position: relative;
		display: grid;
		justify-items: center;
		gap: 14px;
		padding-block: clamp(110px, 14vw, 200px);
		text-align: center;
		isolation: isolate;
	}
	.next-kolam {
		position: absolute;
		z-index: -1;
		top: 50%;
		left: 50%;
		width: min(560px, 90vw);
		translate: -50% -50%;
		opacity: 0.45;
		--kolam-color: rgb(219 182 113 / 0.5);
		--kolam-dot: rgb(246 244 219 / 0.5);
		transition: opacity 0.6s;
	}
	.next-label {
		color: var(--gold);
	}
	.next-title {
		font-family: var(--font-display);
		font-weight: 300;
		font-size: calc(clamp(2.6rem, 7vw, 7rem) * var(--display-scale));
		line-height: var(--display-leading);
		letter-spacing: var(--display-tracking);
		text-wrap: balance;
		max-width: 14ch;
		transition: color 0.4s;
	}
	:global(:root:lang(ta)) .next-title {
		max-width: 22ch;
	}
	.next-loc {
		color: var(--on-ink-60);
	}
	.next-media {
		position: absolute;
		z-index: -1;
		top: 50%;
		left: 50%;
		width: 260px;
		aspect-ratio: 3 / 4;
		border-radius: 999px 999px 16px 16px;
		overflow: hidden;
		translate: -50% -50%;
		scale: 0.6;
		opacity: 0;
		rotate: -6deg;
		transition:
			scale 0.9s var(--ease-out),
			opacity 0.5s,
			rotate 0.9s var(--ease-out);
	}
	.next-arrow {
		display: grid;
		place-items: center;
		width: 64px;
		height: 64px;
		margin-top: 12px;
		border-radius: 50%;
		border: 1px solid rgb(219 182 113 / 0.5);
		color: var(--gold);
		transition:
			background-color 0.4s,
			color 0.4s,
			transform 0.6s var(--ease-out);
	}
	@media (hover: hover) {
		.next-link:hover .next-media {
			scale: 1;
			opacity: 0.55;
			rotate: 0deg;
		}
		.next-link:hover .next-kolam {
			opacity: 0.15;
		}
		.next-link:hover .next-arrow {
			background: var(--gold);
			color: var(--ink);
			transform: rotate(45deg);
		}
	}
	@media (max-width: 900px) {
		.facts-grid {
			grid-template-columns: 1fr;
		}
		.gallery {
			grid-template-columns: 1fr 1fr;
		}
		.meta > div {
			grid-template-columns: 1fr;
			gap: 8px;
		}
	}
</style>
