<!-- Closing call to action, with a large kolam drawn by scroll behind it. -->
<script lang="ts">
	import { getI18n } from '#lib/i18n/index.ts';
	import { reveal } from '#lib/motion/attachments.ts';
	import type { SiteSettings } from '#lib/content/types.ts';
	import Heading from './Heading.svelte';
	import Eyebrow from './Eyebrow.svelte';
	import Button from './Button.svelte';
	import Kolam from './Kolam.svelte';

	let { settings }: { settings: SiteSettings } = $props();
	const i18n = getI18n();
	let section = $state<HTMLElement | null>(null);
</script>

<section class="band theme-ink section" aria-labelledby="cta-title" bind:this={section}>
	<div class="kolam" aria-hidden="true">
		<Kolam cols={13} shape="diamond" seed={31} density={0.25} draw="scroll" scrollTrigger={section} scrollStart="top 80%" scrollEnd="center 45%" duration={5} strokeWidth={1.3} dotRadius={1.5} />
	</div>
	<div class="shell inner">
		<Eyebrow>{i18n.t.contactBand.eyebrow}</Eyebrow>
		<Heading id="cta-title" class="display" text={i18n.t.contactBand.title} />
		<p class="lede" {@attach reveal()}>{i18n.t.contactBand.text}</p>
		<div class="ctas" {@attach reveal({ delay: 0.1 })}>
			<Button href={i18n.href('/contact')} size="lg" icon="arrow-up-right">{i18n.t.contactBand.cta}</Button>
			<Button href="tel:{settings.phone}" variant="ghost" size="lg" icon="phone">{settings.phoneDisplay}</Button>
			<Button href="https://wa.me/{settings.whatsapp}?text={encodeURIComponent(i18n.t.contact.whatsappMessage)}" external variant="ghost" size="lg" icon="whatsapp">{i18n.t.common.whatsapp}</Button>
		</div>
	</div>
</section>

<style>
	.band {
		position: relative;
		overflow: hidden;
		isolation: isolate;
		padding-block: clamp(120px, 16vw, 220px);
	}
	.kolam {
		position: absolute;
		z-index: -1;
		left: 50%;
		top: 50%;
		width: min(1100px, 130vw);
		translate: -50% -50%;
		--kolam-color: rgb(219 182 113 / 0.22);
		--kolam-dot: rgb(219 182 113 / 0.35);
		mask-image: radial-gradient(closest-side, #000 55%, transparent);
	}
	.inner {
		display: grid;
		justify-items: center;
		text-align: center;
		gap: 26px;
	}
	.inner :global(.display) {
		font-size: calc(clamp(3rem, 8vw, 8rem) * var(--display-scale));
	}
	.ctas {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 12px;
		margin-top: 12px;
	}
</style>
