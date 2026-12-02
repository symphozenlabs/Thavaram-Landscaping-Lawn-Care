<!--
	Selected projects. Desktop: the section pins and vertical scroll drives the
	cards sideways. Touch / small screens / reduced motion: a scroll-snap rail.
-->
<script lang="ts">
	import { getI18n } from '#lib/i18n/index.ts';
	import { gsap, reducedMotion } from '#lib/motion/index.ts';
	import type { Project } from '#lib/content/types.ts';
	import Heading from '../Heading.svelte';
	import Eyebrow from '../Eyebrow.svelte';
	import Button from '../Button.svelte';
	import ProjectCard from '../ProjectCard.svelte';
	import Icon from '../Icon.svelte';

	let { projects }: { projects: Project[] } = $props();
	const i18n = getI18n();
	const shapes = ['arch', 'tall', 'wide', 'tall', 'arch', 'wide'] as const;

	let progress = $state(0);

	function pin(section: HTMLElement) {
		if (reducedMotion()) return;
		const track = section.querySelector<HTMLElement>('.track')!;
		const mm = gsap.matchMedia();
		mm.add('(min-width: 1024px) and (hover: hover)', () => {
			const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
			const tween = gsap.to(track, {
				x: () => -distance(),
				ease: 'none',
				scrollTrigger: {
					trigger: section,
					start: 'top top',
					end: () => `+=${distance()}`,
					pin: true,
					scrub: 0.8,
					invalidateOnRefresh: true,
					onUpdate: (self) => (progress = self.progress)
				}
			});
			return () => tween.scrollTrigger?.kill();
		});
		return () => mm.revert();
	}
</script>

<section class="projects theme-deep sheet" aria-labelledby="projects-title" {@attach pin}>
	<div class="inner">
		<header class="shell head">
			<div>
				<Eyebrow>{i18n.t.projects.eyebrow}</Eyebrow>
				<Heading id="projects-title" class="h2" text={i18n.t.projects.title} />
			</div>
			<div class="side">
				<p class="lede">{i18n.t.projects.intro}</p>
				<Button href={i18n.href('/projects')} variant="ghost">{i18n.t.projects.viewAll}</Button>
			</div>
		</header>

		<div class="viewport">
			<ul class="track">
				{#each projects as project, i (project.slug)}
					<li class="item {shapes[i % shapes.length]}">
						<ProjectCard {project} index={i} shape={shapes[i % shapes.length]} sizes="(max-width: 1023px) 78vw, 30vw" />
					</li>
				{/each}
				<li class="item end">
					<a href={i18n.href('/projects')} class="all" data-cursor={i18n.t.common.view}>
						<span class="all-ring">
							<Icon name="arrow-up-right" size={28} />
						</span>
						<span class="all-label">{i18n.t.common.allProjects}</span>
					</a>
				</li>
			</ul>
		</div>

		<div class="shell progress" aria-hidden="true">
			<span class="bar"><span class="fill" style:transform="scaleX({progress})"></span></span>
			<span class="label">{i18n.t.projects.dragHint}</span>
		</div>
	</div>
</section>

<style>
	.projects {
		position: relative;
		overflow: hidden;
	}
	.inner {
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: clamp(24px, 4vh, 48px);
		padding-block: clamp(88px, 11vh, 120px) clamp(56px, 8vh, 88px);
	}
	.head {
		display: grid;
		grid-template-columns: 1.2fr 0.8fr;
		align-items: end;
		gap: 40px;
	}
	.head :global(.h2) {
		margin-top: 18px;
	}
	.side {
		display: grid;
		gap: 22px;
		justify-items: start;
	}
	.viewport {
		overflow: visible;
	}
	.track {
		display: flex;
		align-items: flex-end;
		gap: clamp(20px, 2.6vw, 40px);
		padding-inline: var(--gutter);
		width: max-content;
		will-change: transform;
	}
	.track {
		--card-h: clamp(240px, calc(100svh - 470px), 480px);
	}
	.item {
		flex: none;
		width: calc(var(--card-h) * 0.8);
	}
	.item.wide {
		width: calc(var(--card-h) * 1.33);
	}
	.item.arch {
		width: calc(var(--card-h) * 0.72);
	}
	.track :global(.media) {
		height: var(--card-h);
		aspect-ratio: auto;
	}
	.end {
		align-self: center;
		width: 260px;
	}
	.all {
		display: grid;
		justify-items: center;
		gap: 18px;
		color: var(--gold);
	}
	.all-ring {
		display: grid;
		place-items: center;
		width: 140px;
		height: 140px;
		border-radius: 50%;
		border: 1px solid rgb(219 182 113 / 0.5);
		transition:
			background-color 0.4s,
			color 0.4s,
			transform 0.6s var(--ease-out);
	}
	.all:hover .all-ring {
		background: var(--gold);
		color: var(--ink);
		transform: rotate(45deg);
	}
	.all-label {
		font-family: var(--font-display);
		font-size: 1.5rem;
	}
	.progress {
		display: flex;
		align-items: center;
		gap: 20px;
		color: var(--on-ink-40);
	}
	.bar {
		flex: 1;
		height: 1px;
		background: var(--line-ink);
		overflow: hidden;
	}
	.fill {
		display: block;
		height: 100%;
		background: var(--gold);
		transform-origin: left;
	}

	@media (max-width: 1023px), (hover: none) {
		.viewport {
			overflow-x: auto;
			scroll-snap-type: x mandatory;
			scrollbar-width: none;
			-webkit-overflow-scrolling: touch;
		}
		.viewport::-webkit-scrollbar {
			display: none;
		}
		.item {
			scroll-snap-align: start;
			scroll-margin-left: var(--gutter);
			width: 76vw;
		}
		.item.wide,
		.item.arch {
			width: 76vw;
		}
		.track :global(.media) {
			height: auto;
			aspect-ratio: 4 / 5;
		}
		.progress {
			display: none;
		}
		.head {
			grid-template-columns: 1fr;
		}
		.inner {
			min-height: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) and (min-width: 1024px) {
		.viewport {
			overflow-x: auto;
		}
	}
</style>
