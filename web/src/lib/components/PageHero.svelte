<!--
	Opening band for inner pages: breadcrumb, eyebrow, display title, lede and an
	optional arch image, with a kolam drawing itself behind. Waits for the
	preloader (first visit) before animating, like the home hero.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Picture as Pic } from '#lib/content/types.ts';
	import { getI18n } from '#lib/i18n/index.ts';
	import { intro } from '#lib/motion/intro.svelte.ts';
	import { parallax } from '#lib/motion/attachments.ts';
	import Heading from './Heading.svelte';
	import Eyebrow from './Eyebrow.svelte';
	import Kolam from './Kolam.svelte';
	import Picture from './Picture.svelte';
	import Logo from './Logo.svelte';

	type Crumb = { label: string; href?: string };
	type Props = {
		eyebrow: string;
		title: string;
		lede?: string;
		crumbs?: Crumb[];
		image?: Pic;
		/** Show the Thavaram logo in the arch instead of a photo. */
		logo?: boolean;
		kolamSeed?: number;
		kolamCols?: number;
		/** Extra content under the lede (buttons, meta). */
		children?: Snippet;
		id?: string;
	};

	let { eyebrow, title, lede, crumbs = [], image, logo = false, kolamSeed = 5, kolamCols = 9, children, id = 'page-title' }: Props = $props();
	const i18n = getI18n();
</script>

<section class="page-hero theme-ink" class:go={intro.done} class:has-image={!!image || logo} aria-labelledby={id}>
	<div class="kolam-bg" aria-hidden="true">
		<Kolam cols={kolamCols} shape="diamond" seed={kolamSeed} draw="load" ready={intro.done} delay={0.15} duration={3.8} strokeWidth={1.4} dotRadius={1.6} />
	</div>

	<div class="shell grid">
		<div class="copy">
			{#if crumbs.length}
				<nav class="crumbs enter" style:--d="0s" aria-label="Breadcrumb">
					<ol>
						<li><a href={i18n.href('/')}>{i18n.t.nav.home}</a></li>
						{#each crumbs as crumb (crumb.label)}
							<li>
								{#if crumb.href}<a href={crumb.href}>{crumb.label}</a>{:else}<span aria-current="page">{crumb.label}</span>{/if}
							</li>
						{/each}
					</ol>
				</nav>
			{/if}
			<div class="enter" style:--d="0.05s"><Eyebrow>{eyebrow}</Eyebrow></div>
			<Heading {id} as="h1" class="display title" text={title} trigger="manual" active={intro.done} delay={0.12} />
			{#if lede}<p class="lede enter" style:--d="0.5s">{lede}</p>{/if}
			{#if children}<div class="extra enter" style:--d="0.65s">{@render children()}</div>{/if}
		</div>

		{#if logo}
			<figure class="arch logo-arch enter" style:--d="0.2s">
				<div class="logo-media" {@attach parallax(0.08)}>
					<Logo variant="stacked" class="arch-logo" drawing={intro.done} title={i18n.t.a11y.logo} />
				</div>
			</figure>
		{:else if image}
			<figure class="arch enter" style:--d="0.2s">
				<div class="arch-media" {@attach parallax(0.16, { scale: 1.1 })}>
					<Picture {image} eager sizes="(max-width: 900px) 90vw, 32vw" />
				</div>
			</figure>
		{/if}
	</div>
</section>

<style>
	.page-hero {
		position: relative;
		overflow: hidden;
		isolation: isolate;
		padding-top: calc(var(--header-h) + clamp(48px, 9vh, 112px));
		padding-bottom: clamp(96px, 12vw, 168px);
	}
	.kolam-bg {
		position: absolute;
		z-index: -1;
		right: -12%;
		top: 50%;
		width: min(78vw, 980px);
		translate: 0 -50%;
		opacity: 0.55;
		--kolam-color: rgb(219 182 113 / 0.42);
		--kolam-dot: rgb(246 244 219 / 0.45);
		pointer-events: none;
		mask-image: radial-gradient(closest-side, #000 55%, transparent);
	}
	.grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		align-items: end;
		gap: clamp(40px, 6vw, 96px);
	}
	.has-image .grid {
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
	}
	.copy {
		display: grid;
		gap: clamp(18px, 2.4vh, 28px);
		justify-items: start;
		max-width: 62rem;
	}
	.copy :global(.title) {
		margin-top: 6px;
	}
	.crumbs ol {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 10px;
		font-size: 0.82rem;
		color: var(--on-ink-40);
	}
	.crumbs li + li::before {
		content: '';
		display: inline-block;
		width: 5px;
		height: 5px;
		margin-right: 10px;
		vertical-align: middle;
		rotate: 45deg;
		border: 1px solid var(--gold);
	}
	.crumbs a {
		transition: color 0.3s;
	}
	.crumbs a:hover {
		color: var(--ivory);
	}
	.crumbs [aria-current] {
		color: var(--on-ink-80);
	}
	.extra {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 6px;
	}
	.arch {
		position: relative;
		justify-self: end;
		width: 100%;
		max-width: 400px;
		aspect-ratio: 3 / 4;
		border-radius: 999px 999px 18px 18px;
		overflow: hidden;
		outline: 1px solid rgb(219 182 113 / 0.5);
		outline-offset: 10px;
		box-shadow: 0 40px 120px -40px rgb(0 0 0 / 0.8);
	}
	.arch-media {
		position: absolute;
		inset: -8% 0;
	}
	.logo-arch {
		background:
			radial-gradient(circle at 50% 42%, rgb(219 182 113 / 0.2), transparent 62%),
			linear-gradient(180deg, var(--ink-raised), var(--ink-deep));
	}
	.logo-media {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		padding: 0 14%;
		color: var(--ivory);
	}
	.logo-media :global(.arch-logo) {
		width: 100%;
		height: auto;
		filter: drop-shadow(0 18px 40px rgb(0 0 0 / 0.45));
	}

	/* Entrance: visible by default, animated only once motion is ready. */
	:global(html[data-motion='ready']) .enter {
		opacity: 0;
		translate: 0 24px;
		transition:
			opacity 1s var(--ease-out) var(--d, 0s),
			translate 1.2s var(--ease-out) var(--d, 0s);
	}
	:global(html[data-motion='ready']) .go .enter {
		opacity: 1;
		translate: 0 0;
	}

	@media (max-width: 900px) {
		.has-image .grid {
			grid-template-columns: 1fr;
		}
		.arch {
			justify-self: start;
			max-width: 340px;
		}
		.kolam-bg {
			right: -40%;
			width: 120vw;
			top: 30%;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		:global(html[data-motion='ready']) .enter {
			opacity: 1;
			translate: none;
			transition: none;
		}
	}
</style>
