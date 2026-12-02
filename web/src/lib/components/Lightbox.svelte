<!--
	Full-screen image viewer. The parent owns the open index (via shallow
	routing, so the browser back button closes it). Keyboard: ← → Esc.
-->
<script lang="ts">
	import { fade, scale } from 'svelte/transition';
	import { expoOut } from 'svelte/easing';
	import type { Picture as Pic } from '#lib/content/types.ts';
	import { getI18n } from '#lib/i18n/index.ts';
	import { lockScroll } from '#lib/motion/index.ts';
	import Icon from './Icon.svelte';

	type Props = { images: Pic[]; index: number; onclose: () => void; onnav: (i: number) => void };
	let { images, index, onclose, onnav }: Props = $props();
	const i18n = getI18n();
	const image = $derived(images[index]);
	let dir = $state(1);

	function go(step: number) {
		dir = step;
		onnav((index + step + images.length) % images.length);
	}

	function setup(node: HTMLElement) {
		lockScroll(true);
		const opener = document.activeElement as HTMLElement | null;
		node.querySelector<HTMLButtonElement>('.close')?.focus();
		const onkey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onclose();
			else if (e.key === 'ArrowRight') go(1);
			else if (e.key === 'ArrowLeft') go(-1);
			else if (e.key === 'Tab') {
				// Keep focus inside the dialog.
				const f = Array.from(node.querySelectorAll<HTMLElement>('button'));
				const first = f[0];
				const last = f[f.length - 1];
				if (e.shiftKey && document.activeElement === first) {
					e.preventDefault();
					last.focus();
				} else if (!e.shiftKey && document.activeElement === last) {
					e.preventDefault();
					first.focus();
				}
			}
		};
		window.addEventListener('keydown', onkey);
		return () => {
			window.removeEventListener('keydown', onkey);
			lockScroll(false);
			opener?.focus?.();
		};
	}

	let startX = 0;
</script>

<div
	class="lightbox"
	role="dialog"
	tabindex="-1"
	aria-modal="true"
	aria-label={i18n.l(image.alt)}
	transition:fade={{ duration: 300 }}
	{@attach setup}
	ontouchstart={(e) => (startX = e.touches[0].clientX)}
	ontouchend={(e) => {
		const dx = e.changedTouches[0].clientX - startX;
		if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
	}}
>
	<button class="backdrop" tabindex="-1" aria-hidden="true" onclick={onclose}></button>

	{#key index}
		<figure class="frame" in:scale={{ start: 0.94, duration: 600, easing: expoOut, opacity: 0 }}>
			<img
				src={image.src}
				srcset={image.srcset}
				sizes="92vw"
				alt={i18n.l(image.alt)}
				width={image.width}
				height={image.height}
				style:--dir={dir}
			/>
			<figcaption>{i18n.l(image.alt)}</figcaption>
		</figure>
	{/key}

	<div class="ui">
		<span class="count num label">{String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
		<button class="close" onclick={onclose} aria-label={i18n.t.common.close}><Icon name="close" size={22} /></button>
	</div>
	{#if images.length > 1}
		<button class="nav prev" onclick={() => go(-1)} aria-label={i18n.t.common.previous}><Icon name="arrow" size={20} /></button>
		<button class="nav next" onclick={() => go(1)} aria-label={i18n.t.common.next}><Icon name="arrow" size={20} /></button>
	{/if}
</div>

<style>
	.lightbox {
		position: fixed;
		inset: 0;
		z-index: 200;
		display: grid;
		place-items: center;
		padding: clamp(64px, 8vh, 96px) clamp(16px, 6vw, 120px);
		color: var(--ivory);
	}
	.backdrop {
		position: absolute;
		inset: 0;
		background: rgb(12 12 10 / 0.94);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		cursor: zoom-out;
	}
	.frame {
		position: relative;
		display: grid;
		gap: 14px;
		justify-items: center;
		max-height: 100%;
		pointer-events: none;
	}
	img {
		max-width: 100%;
		max-height: calc(100svh - 200px);
		width: auto;
		height: auto;
		object-fit: contain;
		border-radius: 14px;
		box-shadow: 0 40px 120px -30px rgb(0 0 0 / 0.9);
	}
	figcaption {
		font-size: 0.88rem;
		color: var(--on-ink-60);
		text-align: center;
		max-width: 40rem;
	}
	.ui {
		position: absolute;
		top: 20px;
		left: 24px;
		right: 24px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.count {
		color: var(--gold);
	}
	.close,
	.nav {
		display: grid;
		place-items: center;
		width: 54px;
		height: 54px;
		border-radius: 50%;
		border: 1px solid var(--line-ink);
		background: rgb(35 35 30 / 0.7);
		transition:
			background-color 0.3s,
			color 0.3s,
			transform 0.4s var(--ease-out);
	}
	.close:hover,
	.nav:hover {
		background: var(--gold);
		color: var(--ink);
	}
	.close:hover {
		transform: rotate(90deg);
	}
	.nav {
		position: absolute;
		top: 50%;
		translate: 0 -50%;
	}
	.prev {
		left: clamp(12px, 2vw, 32px);
	}
	.prev :global(svg) {
		rotate: 180deg;
	}
	.next {
		right: clamp(12px, 2vw, 32px);
	}
	@media (max-width: 700px) {
		.nav {
			top: auto;
			bottom: 20px;
			translate: none;
		}
	}
</style>
