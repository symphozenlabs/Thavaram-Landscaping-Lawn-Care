<!-- A horizontal sikku-kolam band used as a section divider ("karai" border). -->
<script lang="ts">
	import Kolam from './Kolam.svelte';

	type Props = { cols?: number; seed?: number; draw?: 'inview' | 'scroll' | 'none'; class?: string };
	let { cols = 24, seed = 3, draw = 'inview', class: className = '' }: Props = $props();
</script>

<div class="band {className}" aria-hidden="true">
	<Kolam {cols} rows={2} shape="square" {seed} spacing={22} petal={1.05} turn={0.42} {draw} duration={3.4} strokeWidth={1.6} dotRadius={1.7} />
</div>

<style>
	.band {
		width: 100%;
		overflow: hidden;
		mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
	}
	.band :global(.kolam) {
		width: 100%;
		height: auto;
	}
</style>
