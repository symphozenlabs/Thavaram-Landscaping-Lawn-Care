<script lang="ts">
	import type { PageProps } from './$types';
	import { tick } from 'svelte';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { getI18n } from '#lib/i18n/index.ts';
	import { Flip, gsap, ScrollTrigger, reducedMotion } from '#lib/motion/index.ts';
	import type { ProjectCategory } from '#lib/content/types.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import ContactBand from '#lib/components/ContactBand.svelte';

	let { data }: PageProps = $props();
	const i18n = getI18n();

	const projects = $derived([...data.content.projects].sort((a, b) => a.order - b.order));
	const order: ProjectCategory[] = ['residential', 'commercial', 'institutional', 'concept'];
	const categories = $derived(order.filter((c) => projects.some((p) => p.category === c)));

	type Filter = ProjectCategory | 'all';
	const initial = page.url.searchParams.get('c');
	let filter = $state<Filter>(order.includes(initial as ProjectCategory) ? (initial as ProjectCategory) : 'all');

	const visible = $derived(projects.filter((p) => filter === 'all' || p.category === filter));

	let grid: HTMLUListElement;

	async function choose(next: Filter) {
		if (next === filter) return;
		const items = grid.querySelectorAll('.item');
		const state = reducedMotion() ? null : Flip.getState(items);
		filter = next;
		const url = new URL(page.url.href);
		if (next === 'all') url.searchParams.delete('c');
		else url.searchParams.set('c', next);
		goto(url, { state: page.state, shallow: true, replace: true });
		await tick();
		if (state) {
			Flip.from(state, {
				duration: 0.85,
				ease: 'expo.out',
				absolute: true,
				stagger: 0.03,
				onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'expo.out', stagger: 0.05 }),
				onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.35, ease: 'power2.in' }),
				onComplete: () => ScrollTrigger.refresh()
			});
		}
	}

	const count = (c: Filter) => (c === 'all' ? projects.length : projects.filter((p) => p.category === c).length);
</script>

<Seo title={i18n.t.projects.pageTitle} description={i18n.t.projects.intro} />

<PageHero
	eyebrow={i18n.t.projects.eyebrow}
	title={i18n.t.projects.title}
	lede={i18n.t.projects.intro}
	crumbs={[{ label: i18n.t.nav.projects }]}
	kolamSeed={21}
	kolamCols={11}
/>

<section class="work theme-deep sheet" aria-label={i18n.t.projects.pageTitle}>
	<div class="shell">
		<div class="bar">
			<div class="filters" role="group" aria-label={i18n.t.projects.filterLabel}>
				{#each ['all' as const, ...categories] as c (c)}
					<button class="chip" class:on={filter === c} aria-pressed={filter === c} onclick={() => choose(c)}>
						<span>{c === 'all' ? i18n.t.projects.filterAll : i18n.t.projects.categories[c]}</span>
						<sup class="num">{count(c)}</sup>
					</button>
				{/each}
			</div>
			<p class="total" aria-live="polite">
				<span class="num">{String(visible.length).padStart(2, '0')}</span>
				{i18n.t.projects.count}
			</p>
		</div>

		<ul class="grid" bind:this={grid}>
			{#each projects as project (project.slug)}
				{@const vi = visible.indexOf(project)}
				<li class="item" hidden={vi === -1} data-flip-id={project.slug}>
					<ProjectCard {project} index={projects.indexOf(project)} shape="tall" sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 30vw" />
					<p class="summary">{i18n.l(project.summary)}</p>
				</li>
			{/each}
		</ul>
		{#if visible.length === 0}
			<p class="empty">{i18n.t.projects.empty}</p>
		{/if}
	</div>
</section>

<ContactBand settings={data.content.settings} />

<style>
	.work {
		padding-block: clamp(64px, 8vw, 120px) clamp(120px, 14vw, 200px);
	}
	.bar {
		position: sticky;
		top: calc(var(--header-h) + 4px);
		z-index: 5;
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 16px;
		padding: 10px 10px 10px 10px;
		margin-bottom: clamp(48px, 6vw, 88px);
		border-radius: 999px;
		/* Solid so the cards scrolling underneath never show through. */
		background: var(--ink-raised);
		border: 1px solid var(--line-ink);
		box-shadow: 0 18px 40px -18px rgb(0 0 0 / 0.85);
		transition: top 0.5s var(--ease-out);
	}
	/* While the header is tucked away, the bar takes its place at the top. */
	:global(html[data-header-hidden]) .bar {
		top: 12px;
	}
	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.chip {
		display: inline-flex;
		align-items: flex-start;
		gap: 4px;
		padding: 10px 18px;
		border-radius: 999px;
		font-size: 0.9rem;
		color: var(--on-ink-60);
		transition:
			background-color 0.4s var(--ease-out),
			color 0.3s;
	}
	.chip:hover {
		color: var(--ivory);
	}
	.chip.on {
		background: var(--gold);
		color: var(--ink);
	}
	.chip sup {
		font-size: 0.66rem;
		opacity: 0.7;
	}
	.total {
		padding-right: 16px;
		font-size: 0.86rem;
		color: var(--on-ink-60);
	}
	.total .num {
		font-family: var(--font-display);
		font-size: 1.6rem;
		color: var(--gold-soft);
		margin-right: 6px;
		vertical-align: -3px;
		font-variant-numeric: lining-nums tabular-nums;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(48px, 5vw, 80px) clamp(20px, 2.6vw, 40px);
		align-items: start;
	}
	.item[hidden] {
		display: none;
	}
	.item :global(.card .title) {
		font-size: clamp(1.3rem, 1.7vw, 1.7rem);
	}
	.summary {
		margin-top: 12px;
		padding-left: 44px;
		max-width: 30rem;
		color: var(--on-ink-60);
		font-size: 0.95rem;
		line-height: 1.6;
	}
	.empty {
		color: var(--on-ink-60);
		text-align: center;
		padding-block: 64px;
	}
	@media (max-width: 1100px) {
		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 760px) {
		.bar {
			border-radius: 24px;
			position: static;
		}
		.grid {
			grid-template-columns: 1fr;
		}
		.summary {
			padding-left: 0;
		}
	}
</style>
