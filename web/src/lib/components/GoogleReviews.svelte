<!--
	Live Google reviews (top 5) with the overall rating. Attribution to Google
	Maps and links back to each review / reviewer are required by Google.
-->
<script lang="ts">
	import type { GoogleReviews } from '#lib/content/types.ts';
	import { getI18n } from '#lib/i18n/index.ts';
	import { reveal } from '#lib/motion/attachments.ts';
	import Button from './Button.svelte';
	import Icon from './Icon.svelte';

	let { data }: { data: GoogleReviews } = $props();
	const i18n = getI18n();
	const t = $derived(i18n.t.trust);

	let track = $state<HTMLUListElement>();
	function step(dir: number) {
		if (!track) return;
		const card = track.querySelector('li');
		const w = card ? card.getBoundingClientRect().width + 20 : 320;
		track.scrollBy({ left: dir * w, behavior: 'smooth' });
	}
	const initial = (name: string) => name.trim().charAt(0).toUpperCase();
</script>

<div class="greviews">
	<header class="summary" {@attach reveal()}>
		<div class="score">
			<span class="big num">{data.rating.toFixed(1)}</span>
			<div class="score-meta">
				<span class="stars" role="img" aria-label={t.starsLabel.replace('{rating}', data.rating.toFixed(1))}>
					<span class="stars-base" aria-hidden="true">
						{#each [0, 1, 2, 3, 4] as i (i)}<Icon name="star" size={18} />{/each}
					</span>
					<span class="stars-fill" aria-hidden="true" style:width="{(data.rating / 5) * 100}%">
						{#each [0, 1, 2, 3, 4] as i (i)}<Icon name="star" size={18} />{/each}
					</span>
				</span>
				<span class="count">{t.basedOn.replace('{count}', String(data.count))}</span>
				<span class="source"><Icon name="google" size={14} /> {t.source}</span>
			</div>
		</div>
		<div class="actions">
			{#if data.mapsUrl}
				<Button href={data.mapsUrl} external icon="arrow-up-right">{t.readMore}</Button>
			{/if}
			<Button href={data.writeReviewUrl} external variant="ghost" icon="arrow-up-right">{t.writeReview}</Button>
		</div>
	</header>

	{#if data.reviews.length}
		<div class="rail">
			<ul class="cards" bind:this={track} {@attach reveal({ stagger: true })}>
				{#each data.reviews as review, i (review.author + i)}
					<li class="card">
						<div class="card-top">
							<span class="mini-stars" role="img" aria-label={t.starsLabel.replace('{rating}', String(review.rating))}>
								{#each [0, 1, 2, 3, 4] as s (s)}
									<span class:off={s >= review.rating} aria-hidden="true"><Icon name="star" size={15} /></span>
								{/each}
							</span>
							<span class="g" aria-hidden="true"><Icon name="google" size={16} /></span>
						</div>
						<blockquote class="text">{review.text}</blockquote>
						{#if review.url}
							<a class="more" href={review.url} target="_blank" rel="noopener noreferrer">{t.readMore} ↗</a>
						{/if}
						<footer class="author">
							{#if review.photo}
								<img class="avatar" src={review.photo} alt="" width="40" height="40" loading="lazy" referrerpolicy="no-referrer" />
							{:else}
								<span class="avatar fallback" aria-hidden="true">{initial(review.author)}</span>
							{/if}
							<span class="who">
								{#if review.authorUrl}
									<a href={review.authorUrl} target="_blank" rel="noopener noreferrer">{review.author}</a>
								{:else}
									{review.author}
								{/if}
								<span class="when">{review.when}</span>
							</span>
						</footer>
					</li>
				{/each}
			</ul>
			{#if data.reviews.length > 2}
				<div class="nav">
					<button onclick={() => step(-1)} aria-label={i18n.t.common.previous}><Icon name="arrow" size={18} /></button>
					<button onclick={() => step(1)} aria-label={i18n.t.common.next}><Icon name="arrow" size={18} /></button>
				</div>
			{/if}
		</div>
	{/if}
</div>

<style>
	.greviews {
		display: grid;
		gap: clamp(28px, 3.4vw, 44px);
	}
	.summary {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 24px 40px;
		padding: clamp(24px, 3vw, 40px);
		border-radius: var(--radius);
		background:
			radial-gradient(600px circle at 0% 0%, rgb(219 182 113 / 0.1), transparent 60%),
			var(--ink-raised);
		border: 1px solid var(--line-ink);
	}
	.score {
		display: flex;
		align-items: center;
		gap: clamp(18px, 2.4vw, 32px);
	}
	.big {
		font-family: 'Cormorant Garamond Variable', serif;
		font-variant-numeric: lining-nums;
		font-weight: 300;
		font-size: clamp(4rem, 7vw, 6rem);
		line-height: 0.85;
		color: var(--ivory);
	}
	.score-meta {
		display: grid;
		gap: 8px;
	}
	.stars {
		position: relative;
		display: inline-block;
		width: max-content;
		line-height: 0;
	}
	.stars-base,
	.stars-fill {
		display: inline-flex;
		gap: 3px;
	}
	.stars-base {
		color: rgb(219 182 113 / 0.25);
	}
	.stars-fill {
		position: absolute;
		inset: 0 auto 0 0;
		overflow: hidden;
		color: var(--gold);
		white-space: nowrap;
	}
	.count {
		color: var(--on-ink-80);
	}
	.source {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font-size: 0.82rem;
		color: var(--on-ink-60);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}

	.rail {
		position: relative;
		display: grid;
		gap: 20px;
	}
	.cards {
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: calc((100% - 40px) / 3);
		gap: 20px;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scrollbar-width: none;
		overscroll-behavior-x: contain;
		padding-bottom: 4px;
	}
	.cards::-webkit-scrollbar {
		display: none;
	}
	.card {
		scroll-snap-align: start;
		display: flex;
		flex-direction: column;
		gap: 16px;
		padding: clamp(22px, 2.4vw, 30px);
		border-radius: var(--radius);
		background: var(--ink-raised);
		border: 1px solid var(--line-ink);
		transition:
			border-color 0.4s,
			transform 0.6s var(--ease-out);
	}
	.card:hover {
		border-color: rgb(219 182 113 / 0.4);
		transform: translateY(-4px);
	}
	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.mini-stars {
		display: inline-flex;
		gap: 2px;
		color: var(--gold);
	}
	.mini-stars .off {
		color: rgb(219 182 113 / 0.22);
	}
	.g {
		color: var(--on-ink-60);
	}
	.text {
		flex: 1;
		font-size: 0.98rem;
		line-height: 1.65;
		color: var(--on-ink-80);
		display: -webkit-box;
		-webkit-line-clamp: 7;
		line-clamp: 7;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.more {
		font-size: 0.84rem;
		color: var(--gold);
		width: max-content;
	}
	.more:hover {
		text-decoration: underline;
	}
	.author {
		display: flex;
		align-items: center;
		gap: 12px;
		padding-top: 16px;
		border-top: 1px solid var(--line-ink);
	}
	.avatar {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		object-fit: cover;
		flex: none;
	}
	.fallback {
		display: grid;
		place-items: center;
		background: var(--gold);
		color: var(--ink);
		font-weight: 700;
	}
	.who {
		display: grid;
		gap: 2px;
		font-weight: 600;
		font-size: 0.95rem;
	}
	.who a:hover {
		color: var(--gold);
	}
	.when {
		font-weight: 400;
		font-size: 0.82rem;
		color: var(--on-ink-60);
	}
	.nav {
		display: flex;
		justify-content: flex-end;
		gap: 10px;
	}
	.nav button {
		display: grid;
		place-items: center;
		width: 48px;
		height: 48px;
		border-radius: 50%;
		border: 1px solid var(--line-ink);
		color: var(--ivory);
		transition:
			background-color 0.3s,
			color 0.3s;
	}
	.nav button:hover {
		background: var(--gold);
		color: var(--ink);
	}
	.nav button:first-child :global(svg) {
		rotate: 180deg;
	}
	@media (max-width: 1100px) {
		.cards {
			grid-auto-columns: calc((100% - 20px) / 2);
		}
	}
	@media (max-width: 700px) {
		.cards {
			grid-auto-columns: 86%;
		}
	}
</style>
