<script lang="ts">
	import { getI18n } from '#lib/i18n/index.ts';
	import type { Project } from '#lib/content/types.ts';
	import Picture from './Picture.svelte';

	type Props = { project: Project; index: number; shape?: 'arch' | 'tall' | 'wide'; sizes?: string };
	let { project, index, shape = 'tall', sizes = '(max-width: 900px) 80vw, 30vw' }: Props = $props();
	const i18n = getI18n();
</script>

<a class="card {shape}" href={i18n.href(`/projects/${project.slug}`)} data-cursor={i18n.t.common.view}>
	<div class="media">
		<Picture image={project.cover} {sizes} />
		<span class="cat label">{i18n.t.projects.categories[project.category]}</span>
	</div>
	<div class="meta">
		<span class="idx num">{String(index + 1).padStart(2, '0')}</span>
		<span class="text">
			<span class="title">{i18n.l(project.title)}</span>
			<span class="loc">{i18n.l(project.location)}</span>
		</span>
	</div>
</a>

<style>
	.card {
		display: grid;
		gap: 18px;
	}
	.media {
		position: relative;
		overflow: hidden;
		border-radius: 20px;
		aspect-ratio: 4 / 5;
		background: var(--ink-raised);
	}
	.arch .media {
		border-radius: 999px 999px 20px 20px;
		aspect-ratio: 3 / 4.4;
	}
	.wide .media {
		aspect-ratio: 4 / 3;
	}
	.media :global(img) {
		transition:
			transform 1.1s var(--ease-out),
			filter 0.6s var(--ease-std),
			opacity 0.9s var(--ease-out);
	}
	.card:hover .media :global(img) {
		transform: scale(1.06);
	}
	.cat {
		position: absolute;
		left: 14px;
		bottom: 14px;
		padding: 7px 12px;
		border-radius: 999px;
		background: rgb(18 18 15 / 0.55);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		color: var(--ivory);
		font-size: 0.66rem;
	}
	.meta {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 14px;
		align-items: baseline;
	}
	.idx {
		font-size: 0.75rem;
		color: var(--gold);
		letter-spacing: 0.1em;
	}
	:global(.theme-cream) .idx {
		color: var(--kolam);
	}
	.text {
		display: grid;
		gap: 2px;
	}
	.title {
		font-family: var(--font-display);
		font-size: calc(1.7rem * (0.3 + var(--display-scale) * 0.7));
		line-height: 1.15;
		font-weight: 400;
	}
	.loc {
		font-size: 0.86rem;
		color: var(--on-ink-60);
	}
	:global(.theme-cream) .loc {
		color: var(--muted-dark);
	}
</style>
