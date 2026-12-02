<script lang="ts">
	import type { PageProps } from './$types';
	import { getI18n } from '#lib/i18n/index.ts';
	import { reveal, parallax, wordFill, countUp } from '#lib/motion/attachments.ts';
	import { studioImages } from '#lib/content/seed.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import Heading from '#lib/components/Heading.svelte';
	import Eyebrow from '#lib/components/Eyebrow.svelte';
	import Kolam from '#lib/components/Kolam.svelte';
	import KolamBand from '#lib/components/KolamBand.svelte';
	import ContactBand from '#lib/components/ContactBand.svelte';

	let { data }: PageProps = $props();
	const i18n = getI18n();
	const a = $derived(i18n.t.about);
	const storyWords = $derived(a.storyText.split(/\s+/));
	let nameSection = $state<HTMLElement | null>(null);
</script>

<Seo title={a.metaTitle} description={a.intro} />

<PageHero eyebrow={a.eyebrow} title={a.title} lede={a.intro} image={studioImages.kolamDetail} crumbs={[{ label: i18n.t.nav.studio }]} kolamSeed={13} />

<!-- The name -->
<section class="name theme-cream pulli sheet section" aria-labelledby="name-title" bind:this={nameSection}>
	<div class="name-kolam" aria-hidden="true">
		<Kolam cols={13} shape="diamond" seed={17} draw="scroll" scrollTrigger={nameSection} scrollStart="top 80%" scrollEnd="center 40%" strokeWidth={1.3} dotRadius={1.6} tip />
	</div>
	<div class="shell name-inner">
		<div {@attach reveal()}><Eyebrow>{a.nameEyebrow}</Eyebrow></div>
		<p class="word tamil" lang="ta" aria-hidden="true" {@attach reveal({ delay: 0.05 })}>தாவரம்</p>
		<p class="gloss label" {@attach reveal({ delay: 0.15 })}>
			<span lang="ta">தா · வ · ரம்</span>
			<span class="dot" aria-hidden="true"></span>
			<span>thā · va · ram</span>
			<span class="dot" aria-hidden="true"></span>
			<span>n. {i18n.lang === 'ta' ? 'செடி' : 'plant'}</span>
		</p>
		<div class="plaque" {@attach reveal({ delay: 0.2 })}>
			<h2 id="name-title" class="h3">{a.nameTitle}</h2>
			<p class="name-text lede">{a.nameText}</p>
		</div>
	</div>
</section>

<!-- Story -->
<section class="story theme-ink section sheet" aria-labelledby="story-title">
	<div class="shell story-grid">
		<div>
			<Eyebrow>{i18n.t.nav.studio}</Eyebrow>
			<Heading id="story-title" class="h2 story-title" text={a.storyTitle} />
		</div>
		<div class="story-body">
			{#key i18n.lang}
				<p class="story-text" {@attach wordFill()}>
					{#each storyWords as word, i (i)}<span class="w">{word}</span>{' '}{/each}
				</p>
			{/key}
			<dl class="stats" {@attach reveal({ stagger: true })}>
				{#each i18n.t.trust.stats as stat (stat.label)}
					<div class="stat">
						<dt class="sr-only">{stat.label}</dt>
						<dd class="value" {@attach countUp(stat.value)}>{stat.value}</dd>
						<dd class="stat-label">{stat.label}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</div>
</section>

<!-- Studio -->
<section class="studio theme-deep section sheet" aria-labelledby="studio-title">
	<div class="shell studio-head">
		<Heading id="studio-title" class="h2" text={a.studioTitle} />
		<p class="lede" {@attach reveal()}>{a.studioText}</p>
	</div>
	<div class="shell collage">
		<figure class="c-wall" {@attach reveal()}>
			<div class="c-media" {@attach parallax(0.1, { scale: 1.08 })}><Picture image={studioImages.kolamWall} sizes="(max-width: 900px) 92vw, 56vw" /></div>
		</figure>
		<figure class="c-ta" {@attach reveal({ delay: 0.1 })}>
			<div class="c-media" {@attach parallax(0.2, { scale: 1.12 })}><Picture image={studioImages.signTa} sizes="(max-width: 900px) 45vw, 20vw" /></div>
		</figure>
		<figure class="c-en" {@attach reveal({ delay: 0.2 })}>
			<div class="c-media" {@attach parallax(0.16, { scale: 1.12 })}><Picture image={studioImages.signEn} sizes="(max-width: 900px) 45vw, 20vw" /></div>
		</figure>
	</div>
</section>

<!-- Values -->
<section class="values theme-cream pulli section sheet" aria-labelledby="values-title">
	<div class="shell">
		<header class="values-head">
			<Eyebrow>{i18n.t.manifesto.eyebrow}</Eyebrow>
			<Heading id="values-title" class="h2" text={a.valuesTitle} />
		</header>
		<ul class="value-cards" {@attach reveal({ stagger: true })}>
			{#each a.values as value, i (value.title)}
				<li class="card">
					<div class="card-kolam" aria-hidden="true">
						<Kolam cols={3 + i} shape={i === 1 ? 'square' : 'diamond'} seed={i * 7 + 3} draw="inview" delay={i * 0.2} duration={2.2} strokeWidth={1.6} dotRadius={1.9} />
					</div>
					<span class="card-num num">{['௧', '௨', '௩'][i]}</span>
					<h3 class="h3">{value.title}</h3>
					<p>{value.text}</p>
				</li>
			{/each}
		</ul>
	</div>
	<div class="band-wrap"><KolamBand cols={40} seed={8} /></div>
</section>

<!-- Mission & vision -->
<section class="mv theme-ink section sheet" aria-label="{a.missionTitle} · {a.visionTitle}">
	<div class="shell mv-grid">
		<article {@attach reveal()}>
			<h2 class="label mv-label">{a.missionTitle}</h2>
			<p class="mv-text">{a.missionText}</p>
		</article>
		<div class="mv-rule" aria-hidden="true"></div>
		<article {@attach reveal({ delay: 0.15 })}>
			<h2 class="label mv-label">{a.visionTitle}</h2>
			<p class="mv-text">{a.visionText}</p>
		</article>
	</div>
</section>

<ContactBand settings={data.content.settings} />

<style>
	/* Name */
	.name {
		overflow: hidden;
		isolation: isolate;
		text-align: center;
	}
	.name-kolam {
		position: absolute;
		z-index: -1;
		top: 50%;
		left: 50%;
		width: min(980px, 130vw);
		translate: -50% -50%;
		--kolam-color: rgb(122 74 43 / 0.32);
		--kolam-dot: rgb(122 74 43 / 0.4);
		--kolam-tip: var(--kolam);
	}
	.name-inner {
		display: grid;
		justify-items: center;
		gap: 22px;
	}
	.word {
		font-family: var(--font-tamil-display);
		font-weight: 300;
		font-size: clamp(4.6rem, 15vw, 13rem);
		line-height: 1.25;
		color: var(--kolam);
		letter-spacing: 0;
	}
	.gloss {
		display: inline-flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		gap: 10px 14px;
		color: var(--muted-dark);
		text-transform: none;
		letter-spacing: 0.08em;
	}
	.gloss .dot {
		width: 5px;
		height: 5px;
		rotate: 45deg;
		border: 1px solid var(--kolam);
	}
	.plaque {
		display: grid;
		justify-items: center;
		gap: 14px;
		margin-top: 18px;
		padding: clamp(24px, 3vw, 36px) clamp(24px, 4vw, 48px);
		border-radius: var(--radius);
		background: rgb(239 230 212 / 0.88);
		backdrop-filter: blur(3px);
		-webkit-backdrop-filter: blur(3px);
		box-shadow: 0 0 0 1px var(--line-cream);
	}
	.gloss {
		background: var(--cream);
		padding: 6px 14px;
		border-radius: 999px;
	}
	.name-text {
		max-width: 36rem;
		text-align: center;
	}

	/* Story */
	.story-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
		gap: clamp(40px, 6vw, 112px);
		align-items: start;
	}
	.story-grid :global(.story-title) {
		margin-top: 18px;
	}
	.story-body {
		display: grid;
		gap: clamp(48px, 6vw, 88px);
	}
	.story-text {
		font-family: var(--font-display);
		font-weight: 300;
		font-size: calc(clamp(1.5rem, 2.5vw, 2.4rem) * (0.3 + var(--display-scale) * 0.7));
		line-height: 1.35;
		letter-spacing: -0.01em;
	}
	:global(:root:lang(ta)) .story-text {
		line-height: 1.75;
	}
	.w {
		--fill: 0.18;
		color: color-mix(in oklab, var(--ivory) calc(var(--fill) * 100%), #4b4940);
	}
	.stats {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		border-top: 1px solid var(--line-ink);
	}
	.stat {
		display: grid;
		gap: 8px;
		padding: 24px 16px 0 0;
	}
	.value {
		font-family: 'Cormorant Garamond Variable', serif;
		font-variant-numeric: lining-nums tabular-nums;
		font-weight: 300;
		font-size: clamp(2.6rem, 4.4vw, 4.2rem);
		line-height: 0.9;
		color: var(--gold-soft);
	}
	.stat-label {
		font-size: 0.86rem;
		color: var(--on-ink-60);
	}

	/* Studio */
	.studio-head {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
		gap: 40px;
		align-items: end;
		margin-bottom: clamp(48px, 6vw, 96px);
	}
	.collage {
		display: grid;
		grid-template-columns: 1.7fr 0.75fr 0.75fr;
		gap: clamp(14px, 2vw, 28px);
		align-items: center;
	}
	.collage figure {
		position: relative;
		overflow: hidden;
		border-radius: var(--radius);
		background: var(--ink-raised);
	}
	.c-wall {
		aspect-ratio: 16 / 11;
	}
	.c-ta {
		aspect-ratio: 9 / 15;
		border-radius: 999px 999px var(--radius) var(--radius) !important;
		translate: 0 -8%;
	}
	.c-en {
		aspect-ratio: 9 / 15;
		translate: 0 10%;
	}
	.c-media {
		position: absolute;
		inset: -8% 0;
	}

	/* Values */
	.values-head {
		margin-bottom: clamp(48px, 6vw, 88px);
	}
	.values-head :global(.h2) {
		margin-top: 18px;
	}
	.value-cards {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(16px, 2vw, 28px);
	}
	.card {
		position: relative;
		display: grid;
		align-content: start;
		gap: 14px;
		min-height: 360px;
		padding: clamp(28px, 3vw, 40px);
		border-radius: var(--radius);
		background: rgb(255 255 255 / 0.42);
		border: 1px solid var(--line-cream);
		overflow: hidden;
		transition:
			transform 0.6s var(--ease-out),
			box-shadow 0.6s var(--ease-out);
	}
	.card:hover {
		transform: translateY(-6px);
		box-shadow: 0 30px 60px -30px rgb(60 40 20 / 0.35);
	}
	.card-kolam {
		width: 110px;
		margin-bottom: 18px;
		--kolam-color: var(--kolam);
		--kolam-dot: rgb(122 74 43 / 0.6);
	}
	.card-num {
		position: absolute;
		top: 24px;
		right: 28px;
		font-family: var(--font-tamil-display);
		font-size: 2.4rem;
		color: rgb(122 74 43 / 0.25);
	}
	.card p {
		color: var(--muted-dark);
		line-height: 1.6;
	}
	.band-wrap {
		margin-top: clamp(72px, 9vw, 128px);
		--kolam-color: rgb(122 74 43 / 0.55);
		--kolam-dot: rgb(122 74 43 / 0.5);
	}

	/* Mission / vision */
	.mv-grid {
		display: grid;
		grid-template-columns: 1fr 1px 1fr;
		gap: clamp(32px, 6vw, 112px);
	}
	.mv-rule {
		background: linear-gradient(transparent, var(--gold), transparent);
		opacity: 0.6;
	}
	.mv-label {
		color: var(--gold);
		margin-bottom: 24px;
	}
	.mv-text {
		font-family: var(--font-display);
		font-weight: 300;
		font-size: calc(clamp(1.6rem, 2.8vw, 2.7rem) * (0.3 + var(--display-scale) * 0.7));
		line-height: 1.3;
		text-wrap: pretty;
	}
	:global(:root:lang(ta)) .mv-text {
		line-height: 1.7;
	}

	@media (max-width: 900px) {
		.story-grid,
		.studio-head,
		.value-cards,
		.mv-grid {
			grid-template-columns: 1fr;
		}
		.mv-rule {
			height: 1px;
			background: linear-gradient(90deg, transparent, var(--gold), transparent);
		}
		.stats {
			grid-template-columns: 1fr 1fr;
		}
		.collage {
			grid-template-columns: 1fr 1fr;
		}
		.c-wall {
			grid-column: 1 / -1;
		}
		.c-ta,
		.c-en {
			translate: none;
		}
		.card {
			min-height: 0;
		}
	}
</style>
