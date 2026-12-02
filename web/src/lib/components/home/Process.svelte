<!-- "One unbroken line": four steps joined by a kolam band that draws as you scroll. -->
<script lang="ts">
	import { getI18n } from '#lib/i18n/index.ts';
	import { reveal } from '#lib/motion/attachments.ts';
	import Heading from '../Heading.svelte';
	import Eyebrow from '../Eyebrow.svelte';
	import Kolam from '../Kolam.svelte';

	const i18n = getI18n();
	const tamilNumerals = ['௧', '௨', '௩', '௪'];
	let section = $state<HTMLElement | null>(null);
</script>

<section class="process theme-cream pulli section sheet" aria-labelledby="process-title" bind:this={section}>
	<div class="shell">
		<header class="head">
			<Eyebrow>{i18n.t.process.eyebrow}</Eyebrow>
			<Heading id="process-title" class="h2" text={i18n.t.process.title} />
		</header>

		<div class="line" aria-hidden="true">
			<Kolam cols={34} rows={2} shape="square" seed={14} spacing={22} petal={1.05} draw="scroll" scrollTrigger={section} scrollStart="top 70%" scrollEnd="bottom 75%" duration={4} strokeWidth={1.8} dotRadius={1.9} />
		</div>

		<ol class="steps" {@attach reveal({ stagger: true })}>
			{#each i18n.t.process.steps as step, i (i)}
				<li>
					<span class="numeral tamil" aria-hidden="true">{tamilNumerals[i]}</span>
					<span class="num label">{String(i + 1).padStart(2, '0')}</span>
					<h3 class="h3">{step.title}</h3>
					<p>{step.text}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.process {
		--kolam-color: var(--kolam);
	}
	.head {
		display: grid;
		gap: 20px;
		max-width: 52rem;
	}
	.line {
		margin: clamp(48px, 6vw, 88px) calc(var(--gutter) * -0.5) 32px;
		opacity: 0.85;
	}
	.line :global(.kolam) {
		width: 100%;
		height: auto;
	}
	.steps {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: clamp(24px, 3vw, 48px);
	}
	.steps li {
		position: relative;
		display: grid;
		align-content: start;
		gap: 12px;
		padding-top: 24px;
		border-top: 1px solid var(--line-cream);
	}
	.numeral {
		position: absolute;
		right: 0;
		top: 8px;
		font-size: 4.4rem;
		line-height: 1;
		color: rgb(122 74 43 / 0.16);
	}
	.num {
		color: var(--kolam);
	}
	.steps h3 {
		color: var(--text-dark);
	}
	.steps p {
		color: var(--muted-dark);
		max-width: 28ch;
	}
	@media (max-width: 960px) {
		.steps {
			grid-template-columns: 1fr 1fr;
			row-gap: 48px;
		}
	}
	@media (max-width: 560px) {
		.steps {
			grid-template-columns: 1fr;
		}
	}
</style>
