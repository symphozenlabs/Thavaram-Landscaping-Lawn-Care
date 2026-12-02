<script lang="ts">
	import { getI18n } from '#lib/i18n/index.ts';
	import { intro } from '#lib/motion/intro.svelte.ts';
	import { parallax } from '#lib/motion/attachments.ts';
	import { scrollToTarget } from '#lib/motion/index.ts';
	import { heroImage } from '#lib/content/seed.ts';
	import type { SiteSettings } from '#lib/content/types.ts';
	import Heading from '../Heading.svelte';
	import Eyebrow from '../Eyebrow.svelte';
	import Button from '../Button.svelte';
	import Kolam from '../Kolam.svelte';
	import Picture from '../Picture.svelte';
	import Logo from '../Logo.svelte';
	import Icon from '../Icon.svelte';

	let { settings }: { settings: SiteSettings } = $props();
	const i18n = getI18n();

	const sealText = $derived(
		i18n.lang === 'ta'
			? 'தாவரம் · இயற்கை எழில் வடிவமைப்பு · சேலம் · '
			: 'Thavaram · Landscaping & Lawn Care · Salem · '
	);
</script>

<section class="hero theme-ink" class:go={intro.done} aria-labelledby="hero-title">
	<div class="shell grid">
		<div class="copy">
			<div class="enter" style:--d="0.05s"><Eyebrow>{i18n.t.hero.eyebrow}</Eyebrow></div>
			<Heading id="hero-title" as="h1" class="display title" lines={i18n.t.hero.lines} trigger="manual" active={intro.done} delay={0.15} />
			<p class="lede enter" style:--d="0.55s">{i18n.t.hero.sub}</p>
			<div class="ctas enter" style:--d="0.7s">
				<Button href={i18n.href('/contact')} size="lg" icon="arrow-up-right">{i18n.t.hero.primary}</Button>
				<Button href={i18n.href('/projects')} variant="ghost" size="lg">{i18n.t.hero.secondary}</Button>
			</div>
			<ul class="proof enter" style:--d="0.85s">
				<li>
					<a href={settings.googleReviews} target="_blank" rel="noopener noreferrer" class="rating">
						<span class="stars" aria-hidden="true">
							{#each [0, 1, 2, 3, 4] as i (i)}<Icon name="star" size={14} />{/each}
						</span>
						<span>{i18n.t.hero.rating}</span>
					</a>
				</li>
				<li class="sep" aria-hidden="true"></li>
				<li>{i18n.t.hero.trusted}</li>
			</ul>
		</div>

		<div class="visual">
			<div class="kolam-bg" aria-hidden="true">
				<Kolam cols={11} shape="diamond" seed={11} draw="load" ready={intro.done} delay={0.2} duration={4.6} strokeWidth={1.5} dotRadius={1.7} />
			</div>
			<figure class="arch enter" style:--d="0.25s">
				<div class="arch-media" {@attach parallax(0.18, { scale: 1.12 })}>
					<Picture image={heroImage} eager sizes="(max-width: 900px) 92vw, 34vw" />
				</div>
				<figcaption class="caption">{i18n.t.hero.frameCaption}</figcaption>
			</figure>
			<a class="seal enter" style:--d="0.95s" href={i18n.href('/projects')} aria-label={i18n.t.hero.secondary} data-cursor={i18n.t.common.view}>
				<svg class="ring" viewBox="0 0 200 200" aria-hidden="true">
					<defs><path id="seal-path" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" /></defs>
					<text><textPath href="#seal-path" textLength="488">{sealText}</textPath></text>
				</svg>
				<Logo variant="emblem" class="seal-mark" />
			</a>
		</div>
	</div>

	<div class="bar shell enter" style:--d="1.05s">
		<span class="label">{i18n.t.hero.barLeft}</span>
		<button class="scroll label" onclick={() => scrollToTarget('#manifesto', 0)}>
			<span>{i18n.t.common.scroll}</span>
			<span class="scroll-dot" aria-hidden="true"><Icon name="arrow" size={14} /></span>
		</button>
		<span class="label right">{i18n.t.hero.barRight}</span>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding-top: calc(var(--header-h) + clamp(24px, 4vh, 56px));
		overflow: hidden;
		isolation: isolate;
	}
	.grid {
		flex: 1;
		display: grid;
		grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr);
		align-items: center;
		gap: clamp(32px, 5vw, 96px);
		padding-bottom: clamp(24px, 4vh, 48px);
	}
	.copy {
		position: relative;
		z-index: 2;
		display: grid;
		gap: clamp(20px, 2.6vh, 32px);
	}
	.copy :global(.title) {
		margin-top: 4px;
	}
	.ctas {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 6px;
	}
	.proof {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px 18px;
		color: var(--on-ink-60);
		font-size: 0.86rem;
	}
	.rating {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		transition: color 0.3s;
	}
	.rating:hover {
		color: var(--ivory);
	}
	.stars {
		display: inline-flex;
		gap: 2px;
		color: var(--gold);
	}
	.sep {
		width: 1px;
		height: 16px;
		background: var(--line-ink);
	}

	/* Visual column */
	.visual {
		position: relative;
		justify-self: end;
		width: 100%;
		max-width: 520px;
	}
	.kolam-bg {
		position: absolute;
		z-index: -1;
		left: 50%;
		top: 42%;
		width: 165%;
		translate: -50% -50%;
		--kolam-color: rgb(219 182 113 / 0.5);
		--kolam-dot: rgb(246 244 219 / 0.55);
		pointer-events: none;
	}
	.arch {
		position: relative;
		height: min(72svh, 720px);
		min-height: 420px;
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
	.caption {
		position: absolute;
		left: 50%;
		bottom: 18px;
		translate: -50% 0;
		padding: 6px 14px;
		border-radius: 999px;
		background: rgb(18 18 15 / 0.55);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		font-size: 0.74rem;
		color: var(--on-ink-80);
		white-space: nowrap;
	}
	.seal {
		position: absolute;
		left: -64px;
		bottom: 64px;
		width: 132px;
		height: 132px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		background: var(--ink);
		border: 1px solid var(--line-ink);
		transition: transform 0.6s var(--ease-out);
	}
	.seal:hover {
		transform: scale(1.05);
	}
	.ring {
		position: absolute;
		inset: 6px;
		width: calc(100% - 12px);
		animation: spin 36s linear infinite;
	}
	.ring text {
		fill: var(--gold-soft);
		font-size: 13.5px;
		font-family: var(--font-body);
		font-weight: 600;
		letter-spacing: 0.18em;
		text-transform: uppercase;
	}
	:global(:lang(ta)) .ring text {
		letter-spacing: 0.02em;
		font-size: 13px;
	}
	.seal :global(.seal-mark) {
		width: 42px;
	}
	@keyframes spin {
		to {
			rotate: 360deg;
		}
	}

	/* Bottom bar */
	.bar {
		position: relative;
		z-index: 2;
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		gap: 16px;
		min-height: 76px;
		border-top: 1px solid var(--line-ink);
		color: var(--on-ink-60);
	}
	.bar .right {
		justify-self: end;
		text-align: right;
	}
	.scroll {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		color: var(--ivory);
		min-height: 44px;
	}
	.scroll-dot {
		display: grid;
		place-items: center;
		width: 34px;
		height: 34px;
		border-radius: 50%;
		background: var(--ivory);
		color: var(--ink);
		rotate: 90deg;
		transition: transform 0.4s var(--ease-out);
	}
	.scroll:hover .scroll-dot {
		transform: translateX(3px);
	}

	/* Entrance choreography (fail-safe: only hidden once motion is ready) */
	:global(html[data-motion='ready']) .hero:not(.go) .enter {
		opacity: 0;
		transform: translate3d(0, 26px, 0);
	}
	:global(html[data-motion='ready']) .hero:not(.go) .arch :global(img) {
		scale: 1.14;
	}
	.enter {
		transition:
			opacity 1s var(--ease-out) var(--d, 0s),
			transform 1.2s var(--ease-out) var(--d, 0s);
	}
	.arch :global(img) {
		transition: scale 2.2s var(--ease-out) 0.2s;
	}

	@media (max-width: 900px) {
		.grid {
			grid-template-columns: 1fr;
			align-items: start;
			gap: 56px;
		}
		.visual {
			justify-self: center;
			max-width: 440px;
			margin-inline: auto;
		}
		.arch {
			height: 64svh;
			min-height: 360px;
		}
		.seal {
			left: -18px;
			bottom: 32px;
			width: 104px;
			height: 104px;
		}
		.seal :global(.seal-mark) {
			width: 32px;
		}
		.ring text {
			font-size: 13px;
		}
		.bar {
			margin-top: 40px;
		}
	}
	@media (max-width: 560px) {
		.bar {
			grid-template-columns: 1fr auto;
		}
		.bar .right {
			display: none;
		}
		.ctas :global(.btn) {
			flex: 1 1 100%;
			justify-content: space-between;
		}
	}
	@media (max-height: 760px) and (min-width: 901px) {
		.arch {
			height: 64svh;
		}
	}
</style>
