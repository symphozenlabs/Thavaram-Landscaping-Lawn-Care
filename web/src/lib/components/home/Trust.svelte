<script lang="ts">
	import { getI18n } from '#lib/i18n/index.ts';
	import { countUp, reveal } from '#lib/motion/attachments.ts';
	import type { Client, GoogleReviews as GoogleReviewsData, SiteSettings, Testimonial } from '#lib/content/types.ts';
	import { sectors } from '#lib/content/seed.ts';
	import Heading from '../Heading.svelte';
	import Eyebrow from '../Eyebrow.svelte';
	import Button from '../Button.svelte';
	import Icon from '../Icon.svelte';
	import GoogleReviews from '../GoogleReviews.svelte';

	type Props = { clients: Client[]; testimonials: Testimonial[]; settings: SiteSettings; google?: GoogleReviewsData | null };
	let { clients, testimonials, settings, google = null }: Props = $props();
	const i18n = getI18n();

	// Live Google data (when configured) replaces the hand-entered rating.
	const live = $derived(google && google.count > 0 ? google : null);
	const stats = $derived(
		i18n.t.trust.stats.map((s, i) => (i === 1 && live ? { ...s, value: live.rating.toFixed(1) } : s))
	);

	const names = $derived([...clients.map((c) => c.name), ...sectors.map((s) => i18n.l(s))]);
</script>

<section class="trust theme-ink section trust-pad" aria-labelledby="trust-title">
	<div class="shell top">
		<div class="intro">
			<Eyebrow>{i18n.t.trust.eyebrow}</Eyebrow>
			<Heading id="trust-title" class="h2" text={i18n.t.trust.title} />
			<p class="lede" {@attach reveal()}>{i18n.t.trust.text}</p>
		</div>

		<dl class="stats" {@attach reveal({ stagger: true })}>
			{#each stats as stat (stat.label)}
				<div class="stat">
					<dt class="sr-only">{stat.label}</dt>
					<dd class="value num" {@attach countUp(stat.value)}>{stat.value}</dd>
					<dd class="stat-label">{stat.label}</dd>
				</div>
			{/each}
		</dl>
	</div>

	<div class="marquee" aria-label={i18n.t.trust.clientsLabel}>
		<p class="sr-only">{names.join(', ')}</p>
		<div class="marquee-track" aria-hidden="true">
			{#each [0, 1] as copy (copy)}
				<div class="marquee-set">
					{#each names as name, i (i)}
						<span class="name">{name}</span>
						<svg class="knot" viewBox="-12 -12 24 24"><path d="M0 -8 C4 -8 4 -4 0 0 C-4 4 -4 8 0 8 C4 8 4 4 0 0 C-4 -4 -4 -8 0 -8Z M-8 0 C-8 -4 -4 -4 0 0 C4 4 8 4 8 0 C8 -4 4 -4 0 0 C-4 4 -8 4 -8 0Z" /></svg>
					{/each}
				</div>
			{/each}
		</div>
	</div>

	<div class="shell bottom">
		{#if live}
			<div class="google-head">
				<Heading id="google-reviews-title" class="h3 g-title" text={i18n.t.trust.googleTitle} />
			</div>
			<GoogleReviews data={live} />
		{:else}
		{#if testimonials.length}
			<ul class="quotes" {@attach reveal({ stagger: true })}>
				{#each testimonials as q, i (i)}
					<li>
						<blockquote>“{i18n.l(q.quote)}”</blockquote>
						<p class="who"><strong>{q.name}</strong> · {i18n.l(q.role)}</p>
					</li>
				{/each}
			</ul>
		{/if}

		<div class="review" {@attach reveal()}>
			<div class="score">
				<span class="big num">{settings.googleRating.toFixed(1)}</span>
				<span class="stars" aria-label="{settings.googleRating} / 5">
					{#each [0, 1, 2, 3, 4] as i (i)}<Icon name="star" size={20} />{/each}
				</span>
			</div>
			<div class="review-copy">
				<h3 class="h3">{i18n.t.trust.reviewsTitle}</h3>
				<p>{i18n.t.trust.reviewsText}</p>
			</div>
			<div class="review-ctas">
				<Button href={settings.googleReviews} external icon="arrow-up-right">{i18n.t.trust.reviewsCta}</Button>
				<Button href={settings.instagram} external variant="ghost" icon="arrow-up-right">{settings.instagramHandle}</Button>
			</div>
		</div>
		{/if}
	</div>
</section>

<style>
	.trust-pad {
		padding-bottom: clamp(48px, 6vw, 80px);
	}
	.top {
		display: grid;
		grid-template-columns: 1.1fr 0.9fr;
		gap: clamp(40px, 6vw, 112px);
		align-items: end;
	}
	.intro {
		display: grid;
		gap: 22px;
	}
	.stats {
		display: grid;
		grid-template-columns: 1fr 1fr;
		border-top: 1px solid var(--line-ink);
		border-left: 1px solid var(--line-ink);
	}
	.stat {
		display: grid;
		gap: 8px;
		padding: clamp(20px, 2.4vw, 32px);
		border-right: 1px solid var(--line-ink);
		border-bottom: 1px solid var(--line-ink);
	}
	.value {
		font-variant-numeric: lining-nums tabular-nums;
		font-family: 'Cormorant Garamond Variable', serif;
		font-weight: 300;
		font-size: clamp(3.2rem, 6vw, 5.4rem);
		line-height: 0.9;
		letter-spacing: -0.03em;
		color: var(--gold-soft);
	}
	.stat-label {
		color: var(--on-ink-60);
		font-size: 0.9rem;
	}

	.marquee {
		margin-block: clamp(72px, 9vw, 128px);
		border-block: 1px solid var(--line-ink);
		padding-block: 26px;
		overflow: hidden;
		mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
	}
	.marquee-track {
		display: flex;
		width: max-content;
		animation: marquee 48s linear infinite;
	}
	.marquee:hover .marquee-track {
		animation-play-state: paused;
	}
	.marquee-set {
		display: flex;
		align-items: center;
		gap: 40px;
		padding-right: 40px;
	}
	.name {
		font-family: var(--font-display);
		font-size: calc(clamp(1.8rem, 3vw, 2.8rem) * (0.35 + var(--display-scale) * 0.65));
		font-weight: 300;
		white-space: nowrap;
		color: var(--on-ink-80);
	}
	.knot {
		width: 22px;
		height: 22px;
		flex: none;
		fill: none;
		stroke: var(--gold);
		stroke-width: 1.4;
	}
	@keyframes marquee {
		to {
			transform: translateX(-50%);
		}
	}

	.google-head {
		margin-bottom: clamp(20px, 2.6vw, 32px);
	}
	.quotes {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 24px;
		margin-bottom: 40px;
	}
	.quotes li {
		padding: 32px;
		border-radius: var(--radius);
		background: var(--ink-raised);
	}
	blockquote {
		font-family: var(--font-display);
		font-size: 1.4rem;
		line-height: 1.4;
		margin-bottom: 18px;
	}
	.who {
		color: var(--on-ink-60);
		font-size: 0.9rem;
	}
	.review {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: clamp(24px, 4vw, 64px);
		padding: clamp(28px, 4vw, 48px);
		border-radius: var(--radius);
		background:
			radial-gradient(600px circle at 0% 0%, rgb(219 182 113 / 0.1), transparent 60%),
			var(--ink-raised);
		border: 1px solid var(--line-ink);
	}
	.score {
		display: grid;
		gap: 8px;
		justify-items: start;
	}
	.big {
		font-variant-numeric: lining-nums;
		font-family: 'Cormorant Garamond Variable', serif;
		font-size: clamp(4rem, 7vw, 6rem);
		font-weight: 300;
		line-height: 0.85;
		color: var(--ivory);
	}
	.stars {
		display: inline-flex;
		gap: 3px;
		color: var(--gold);
	}
	.review-copy {
		display: grid;
		gap: 8px;
	}
	.review-copy p {
		color: var(--on-ink-60);
	}
	.review-ctas {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}
	@media (max-width: 960px) {
		.top {
			grid-template-columns: 1fr;
		}
		.review {
			grid-template-columns: 1fr;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.marquee-track {
			animation: none;
		}
	}
</style>
