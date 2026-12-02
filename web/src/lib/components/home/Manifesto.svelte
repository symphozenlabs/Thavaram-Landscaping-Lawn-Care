<script lang="ts">
	import { getI18n } from '#lib/i18n/index.ts';
	import { wordFill, reveal } from '#lib/motion/attachments.ts';
	import Eyebrow from '../Eyebrow.svelte';
	import KolamBand from '../KolamBand.svelte';

	const i18n = getI18n();
	const words = $derived(i18n.t.manifesto.text.split(/\s+/));
</script>

<section id="manifesto" class="manifesto theme-ink section" aria-label={i18n.t.manifesto.eyebrow}>
	<KolamBand cols={44} seed={5} class="band" />
	<div class="shell inner">
		<div {@attach reveal()}><Eyebrow>{i18n.t.manifesto.eyebrow}</Eyebrow></div>
		{#key i18n.lang}
			<p class="statement" {@attach wordFill()}>
				{#each words as word, i (i)}<span class="w">{word}</span>{' '}{/each}
			</p>
		{/key}
		<p class="sub" {@attach reveal({ delay: 0.1 })}>
			{i18n.t.manifesto.sub} <span>{i18n.t.manifesto.subMuted}</span>
		</p>
	</div>
</section>

<style>
	.manifesto {
		padding-top: 0;
	}
	.manifesto :global(.band) {
		--kolam-color: rgb(219 182 113 / 0.4);
		margin-bottom: clamp(80px, 10vw, 150px);
	}
	.inner {
		display: grid;
		justify-items: center;
		text-align: center;
		gap: clamp(28px, 4vw, 48px);
	}
	.statement {
		max-width: 56rem;
		font-family: var(--font-display);
		font-weight: 300;
		font-size: calc(clamp(1.9rem, 3.7vw, 3.6rem) * (0.3 + var(--display-scale) * 0.7));
		line-height: 1.22;
		letter-spacing: -0.02em;
		text-wrap: balance;
	}
	:global(:lang(ta)) .statement {
		line-height: 1.6;
		letter-spacing: 0;
	}
	.w {
		--fill: 0.18;
		color: color-mix(in oklab, var(--ivory) calc(var(--fill) * 100%), #4b4940);
		transition: color 0.15s linear;
	}
	.sub {
		max-width: 34rem;
		font-size: 1.05rem;
		color: var(--ivory);
	}
	.sub span {
		color: var(--on-ink-40);
	}
</style>
