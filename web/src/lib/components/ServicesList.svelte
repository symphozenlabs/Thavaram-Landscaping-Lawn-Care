<!--
	Editorial service index. On desktop a framed image preview follows the
	cursor over the list; on touch every row carries its own thumbnail.
-->
<script lang="ts">
	import { getI18n, l, otherLocale } from '#lib/i18n/index.ts';
	import { gsap, finePointer } from '#lib/motion/index.ts';
	import { reveal } from '#lib/motion/attachments.ts';
	import type { Service } from '#lib/content/types.ts';
	import Picture from './Picture.svelte';
	import Icon from './Icon.svelte';

	let { services }: { services: Service[] } = $props();
	const i18n = getI18n();
	const other = $derived(otherLocale(i18n.lang));

	let active = $state(-1);
	let preview: HTMLDivElement;

	function follow(node: HTMLElement) {
		if (!finePointer()) return;
		const xTo = gsap.quickTo(preview, 'x', { duration: 0.7, ease: 'power3' });
		const yTo = gsap.quickTo(preview, 'y', { duration: 0.7, ease: 'power3' });
		const move = (e: PointerEvent) => {
			const r = node.getBoundingClientRect();
			xTo(e.clientX - r.left);
			yTo(e.clientY - r.top);
		};
		node.addEventListener('pointermove', move);
		return () => node.removeEventListener('pointermove', move);
	}
</script>

<div class="list" {@attach follow} onpointerleave={() => (active = -1)} role="presentation">
	<ol {@attach reveal({ stagger: true })}>
		{#each services as service, i (service.slug)}
			<li>
				<a
					href={i18n.href(`/services/${service.slug}`)}
					class="row"
					class:dim={active !== -1 && active !== i}
					onpointerenter={() => (active = i)}
					onfocus={() => (active = i)}
					data-cursor={i18n.t.common.explore}
				>
					<span class="idx num label">{String(i + 1).padStart(2, '0')}</span>
					<span class="text">
						<span class="title h3">{i18n.l(service.title)}</span>
						<span class="sub">
							{i18n.l(service.subtitle)}
							<span class="alt" lang={other}>· {l(service.title, other)}</span>
						</span>
					</span>
					<span class="thumb" aria-hidden="true"><Picture image={service.image} sizes="96px" alt="" /></span>
					<span class="go" aria-hidden="true"><Icon name="arrow-up-right" size={20} /></span>
				</a>
			</li>
		{/each}
	</ol>

	<div class="preview" class:show={active !== -1} bind:this={preview} aria-hidden="true">
		{#each services as service, i (service.slug)}
			<div class="frame" class:on={active === i}>
				<Picture image={service.image} sizes="360px" alt="" />
			</div>
		{/each}
	</div>
</div>

<style>
	.list {
		position: relative;
	}
	ol {
		border-top: 1px solid var(--line-cream);
	}
	.row {
		position: relative;
		display: grid;
		grid-template-columns: 56px 1fr auto auto;
		align-items: center;
		gap: 20px;
		padding: clamp(22px, 2.6vw, 34px) 8px;
		border-bottom: 1px solid var(--line-cream);
		transition:
			opacity 0.4s var(--ease-std),
			padding 0.5s var(--ease-out);
	}
	.row::before {
		content: '';
		position: absolute;
		inset: 0;
		background: rgb(122 74 43 / 0.06);
		transform: scaleY(0);
		transform-origin: bottom;
		transition: transform 0.5s var(--ease-out);
		z-index: -1;
	}
	.row:hover::before,
	.row:focus-visible::before {
		transform: none;
	}
	.row:hover {
		padding-left: 20px;
	}
	.dim {
		opacity: 0.38;
	}
	.idx {
		color: var(--kolam);
	}
	.text {
		display: grid;
		gap: 6px;
	}
	.title {
		color: var(--text-dark);
	}
	.sub {
		font-size: 0.9rem;
		color: var(--muted-dark);
	}
	.alt {
		opacity: 0.75;
	}
	.alt:lang(ta) {
		font-family: var(--font-tamil-body);
	}
	.alt:lang(en) {
		font-family: 'Manrope Variable', sans-serif;
	}
	.thumb {
		display: none;
		width: 72px;
		height: 72px;
		border-radius: 50%;
		overflow: hidden;
	}
	.go {
		display: grid;
		place-items: center;
		width: 48px;
		height: 48px;
		border-radius: 50%;
		border: 1px solid var(--line-cream);
		color: var(--kolam);
		transition:
			background-color 0.35s,
			color 0.35s,
			transform 0.5s var(--ease-out);
	}
	.row:hover .go {
		background: var(--kolam);
		color: var(--cream);
		transform: rotate(45deg);
	}

	.preview {
		position: absolute;
		left: 0;
		top: 0;
		width: 300px;
		height: 380px;
		margin: -190px 0 0 -150px;
		pointer-events: none;
		z-index: 5;
		opacity: 0;
		scale: 0.85;
		transition:
			opacity 0.35s var(--ease-std),
			scale 0.6s var(--ease-out);
	}
	.preview.show {
		opacity: 1;
		scale: 1;
	}
	.frame {
		position: absolute;
		inset: 0;
		border-radius: 999px 999px 16px 16px;
		overflow: hidden;
		clip-path: inset(100% 0 0 0);
		transition: clip-path 0.7s var(--ease-out);
		box-shadow: 0 30px 80px -30px rgb(31 28 22 / 0.6);
	}
	.frame.on {
		clip-path: inset(0 0 0 0);
	}

	@media (hover: none), (max-width: 900px) {
		.preview {
			display: none;
		}
		.thumb {
			display: block;
		}
		.go {
			display: none;
		}
		.row {
			grid-template-columns: 40px 1fr auto;
		}
		.row:hover {
			padding-left: 8px;
		}
	}
</style>
