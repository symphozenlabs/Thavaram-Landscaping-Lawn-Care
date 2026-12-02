<script lang="ts">
	import { page } from '$app/state';
	import { getI18n } from '#lib/i18n/index.ts';
	import Seo from '#lib/components/Seo.svelte';
	import Kolam from '#lib/components/Kolam.svelte';
	import Button from '#lib/components/Button.svelte';
	import Heading from '#lib/components/Heading.svelte';

	const i18n = getI18n();
	const is404 = $derived(page.status === 404);
</script>

<Seo title={is404 ? '404' : String(page.status)} description={i18n.t.notFound.text} />
<svelte:head><meta name="robots" content="noindex" /></svelte:head>

<section class="err theme-ink" aria-labelledby="err-title">
	<div class="kolam" aria-hidden="true">
		<Kolam cols={9} shape="diamond" seed={404} draw="load" duration={3.6} strokeWidth={1.4} dotRadius={1.7} />
	</div>
	<div class="shell inner">
		<p class="code num">{page.status}</p>
		<Heading id="err-title" as="h1" class="h2" text={is404 ? i18n.t.notFound.title : (page.error?.message ?? '')} />
		{#if is404}<p class="lede">{i18n.t.notFound.text}</p>{/if}
		<div class="ctas">
			<Button href={i18n.href('/')} size="lg">{i18n.t.common.backHome}</Button>
			<Button href={i18n.href('/projects')} variant="ghost" size="lg">{i18n.t.common.allProjects}</Button>
		</div>
	</div>
</section>

<style>
	.err {
		position: relative;
		min-height: 100svh;
		display: grid;
		place-items: center;
		overflow: hidden;
		isolation: isolate;
		padding-block: calc(var(--header-h) + 48px) 96px;
		text-align: center;
	}
	.kolam {
		position: absolute;
		z-index: -1;
		top: 50%;
		left: 50%;
		width: min(820px, 120vw);
		translate: -50% -50%;
		opacity: 0.4;
		--kolam-color: rgb(219 182 113 / 0.45);
		--kolam-dot: rgb(246 244 219 / 0.45);
		mask-image: radial-gradient(closest-side, #000 60%, transparent);
	}
	.inner {
		display: grid;
		justify-items: center;
		gap: 24px;
		max-width: 52rem;
	}
	.code {
		font-family: 'Cormorant Garamond Variable', serif;
		font-variant-numeric: lining-nums;
		font-weight: 300;
		font-size: clamp(5rem, 14vw, 11rem);
		line-height: 0.9;
		color: var(--gold);
	}
	.lede {
		margin-inline: auto;
	}
	.ctas {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 12px;
		margin-top: 8px;
	}
</style>
