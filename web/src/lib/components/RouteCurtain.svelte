<!--
	Page transition: an ink curtain wipes up with a tiny kolam knot drawing in
	the centre, the new page renders underneath, and the curtain wipes away.
	Switching language shows the destination language name instead.
-->
<script lang="ts">
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { delocalizePath, isLocale } from '#lib/i18n/index.ts';
	import { reducedMotion, scrollToTop, resetScroll } from '#lib/motion/index.ts';
	import Kolam from './Kolam.svelte';

	let phase = $state<'idle' | 'in' | 'out'>('idle');
	let langLabel = $state<string | null>(null);
	let key = $state(0);

	const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

	onNavigate((nav) => {
		if (!nav.from || !nav.to || reducedMotion()) return;
		const fromPath = nav.from.url.pathname;
		const toPath = nav.to.url.pathname;
		if (fromPath === toPath) return; // same page (hash / query): no curtain

		const fromLang = fromPath.split('/')[1];
		const toLang = toPath.split('/')[1];
		const isLangSwitch = isLocale(fromLang) && isLocale(toLang) && fromLang !== toLang && delocalizePath(fromPath) === delocalizePath(toPath);
		langLabel = isLangSwitch ? (toLang === 'ta' ? 'தமிழ்' : 'English') : null;

		key++;
		phase = 'in';
		return wait(isLangSwitch ? 650 : 560);
	});

	afterNavigate((nav) => {
		if (phase !== 'in') return;
		const keepScroll = nav.from && nav.to && delocalizePath(nav.from.url.pathname) === delocalizePath(nav.to.url.pathname);
		if (!keepScroll) scrollToTop(true);
		requestAnimationFrame(() => {
			resetScroll();
			phase = 'out';
			setTimeout(() => (phase = 'idle'), 900);
		});
	});
</script>

<div class="curtain" class:in={phase === 'in'} class:out={phase === 'out'} aria-hidden="true">
	{#if phase !== 'idle'}
		{#key key}
			<div class="center">
				{#if langLabel}
					<p class="lang" lang={langLabel === 'தமிழ்' ? 'ta' : 'en'}>{langLabel}</p>
				{:else}
					<div class="knot">
						<Kolam cols={3} shape="diamond" seed={2} draw="load" duration={0.6} delay={0} strokeWidth={2.4} dotRadius={2.6} />
					</div>
				{/if}
			</div>
		{/key}
	{/if}
</div>

<style>
	.curtain {
		position: fixed;
		inset: 0;
		z-index: 950;
		pointer-events: none;
		background: var(--ink-deep);
		clip-path: inset(100% 0 0 0);
		display: grid;
		place-items: center;
	}
	.curtain.in {
		pointer-events: auto;
		clip-path: inset(0 0 0 0);
		transition: clip-path 0.55s var(--ease-in-out);
	}
	.curtain.out {
		clip-path: inset(0 0 100% 0);
		transition: clip-path 0.8s var(--ease-in-out);
	}
	.knot {
		width: 72px;
	}
	.lang {
		font-family: var(--font-display);
		font-size: clamp(3rem, 9vw, 7rem);
		font-weight: 300;
		color: var(--gold);
	}
	.lang:lang(ta) {
		font-family: var(--font-tamil-display);
		font-size: clamp(2.4rem, 6vw, 5rem);
	}
	.center {
		animation: fade 0.4s 0.1s both;
	}
	@keyframes fade {
		from {
			opacity: 0;
			transform: translateY(16px);
		}
	}
</style>
