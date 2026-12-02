<!--
	Heading with *emphasis* support and a masked word-rise entrance.
	Words are split on spaces only (never inside a word), so Tamil grapheme
	clusters are never broken apart.
-->
<script lang="ts">
	import { parseEmphasis } from '#lib/i18n/index.ts';
	import { reducedMotion } from '#lib/motion/index.ts';

	type Props = {
		text?: string;
		lines?: string[];
		as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
		class?: string;
		delay?: number;
		/** 'inview' = animate when visible; 'manual' = animate when `active` becomes true. */
		trigger?: 'inview' | 'manual';
		active?: boolean;
		id?: string;
	};

	let { text, lines, as = 'h2', class: className = '', delay = 0, trigger = 'inview', active = false, id }: Props = $props();

	type Word = { text: string; em: boolean; i: number };

	const rows = $derived.by(() => {
		const source = lines ?? (text ? [text] : []);
		let i = 0;
		return source.map((line) => {
			const words: Word[] = [];
			for (const seg of parseEmphasis(line)) {
				for (const w of seg.text.split(/\s+/).filter(Boolean)) words.push({ text: w, em: seg.em, i: i++ });
			}
			return words;
		});
	});

	let seen = $state(false);
	const isIn = $derived(trigger === 'manual' ? active : seen);

	function observe(node: HTMLElement) {
		if (trigger !== 'inview') return;
		if (reducedMotion()) {
			seen = true;
			return;
		}
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					seen = true;
					io.disconnect();
				}
			},
			{ threshold: 0.2 }
		);
		io.observe(node);
		return () => io.disconnect();
	}
</script>

<svelte:element this={as} {id} class="rise {className}" class:is-in={isIn} class:multiline={!!lines} style:--rise-delay="{delay}s" {@attach observe}>
	{#each rows as words, li (li)}
		<span class="row">
			{#each words as w (w.i)}<span class="rise-word"><span style:--wi={w.i}>{#if w.em}<em>{w.text}</em>{:else}{w.text}{/if}</span></span>{' '}{/each}
		</span>
	{/each}
</svelte:element>

<style>
	.multiline .row {
		display: block;
		white-space: nowrap;
	}
	@media (max-width: 640px) {
		.multiline .row {
			white-space: normal;
		}
	}
	:global(:lang(ta)) .multiline .row {
		white-space: normal;
	}
</style>
