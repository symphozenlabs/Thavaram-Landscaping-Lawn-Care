<!-- Pill button / link with an arrow chip that nudges on hover. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from './Icon.svelte';
	import { magnetic } from '#lib/motion/attachments.ts';

	type Props = {
		href?: string;
		variant?: 'gold' | 'ivory' | 'ghost' | 'dark';
		size?: 'md' | 'lg';
		icon?: 'arrow' | 'arrow-up-right' | 'phone' | 'whatsapp' | 'none';
		external?: boolean;
		type?: 'button' | 'submit';
		disabled?: boolean;
		magnet?: boolean;
		class?: string;
		onclick?: (e: MouseEvent) => void;
		children: Snippet;
	};

	let {
		href,
		variant = 'gold',
		size = 'md',
		icon = 'arrow',
		external = false,
		type = 'button',
		disabled = false,
		magnet = true,
		class: className = '',
		onclick,
		children
	}: Props = $props();
</script>

{#snippet inner()}
	<span class="btn-label">{@render children()}</span>
	{#if icon !== 'none'}
		<span class="chip"><Icon name={icon} size={16} /></span>
	{/if}
{/snippet}

{#if href}
	<a
		{href}
		class="btn {variant} {size} {className}"
		target={external ? '_blank' : undefined}
		rel={external ? 'noopener noreferrer' : undefined}
		{onclick}
		{@attach magnet ? magnetic(0.25) : undefined}
	>
		{@render inner()}
	</a>
{:else}
	<button {type} {disabled} class="btn {variant} {size} {className}" {onclick} {@attach magnet ? magnetic(0.25) : undefined}>
		{@render inner()}
	</button>
{/if}

<style>
	.btn {
		--h: 52px;
		display: inline-flex;
		align-items: center;
		gap: 14px;
		min-height: var(--h);
		padding: 6px 6px 6px 24px;
		border-radius: 999px;
		font-size: 0.92rem;
		font-weight: 600;
		letter-spacing: -0.005em;
		white-space: nowrap;
		transition:
			background-color 0.35s var(--ease-std),
			color 0.35s var(--ease-std),
			box-shadow 0.35s var(--ease-std),
			border-color 0.35s var(--ease-std);
		isolation: isolate;
	}
	.lg {
		--h: 60px;
		font-size: 1rem;
		padding-left: 28px;
	}
	.btn:active {
		scale: 0.97;
	}
	.btn:disabled {
		opacity: 0.55;
		pointer-events: none;
	}
	.chip {
		display: grid;
		place-items: center;
		width: calc(var(--h) - 12px);
		height: calc(var(--h) - 12px);
		border-radius: 50%;
		transition:
			transform 0.5s var(--ease-out),
			background-color 0.35s var(--ease-std);
	}
	.btn:hover .chip,
	.btn:focus-visible .chip {
		transform: rotate(-45deg);
	}
	.gold {
		background: var(--gold);
		color: var(--ink);
	}
	.gold .chip {
		background: var(--ink);
		color: var(--gold);
	}
	.gold:hover {
		background: var(--gold-soft);
		box-shadow: 0 10px 40px -10px rgb(219 182 113 / 0.55);
	}
	.ivory {
		background: var(--ivory);
		color: var(--ink);
	}
	.ivory .chip {
		background: var(--ink);
		color: var(--ivory);
	}
	.dark {
		background: var(--ink);
		color: var(--ivory);
	}
	.dark .chip {
		background: var(--gold);
		color: var(--ink);
	}
	.ghost {
		border: 1px solid currentColor;
		border-color: color-mix(in srgb, currentColor 30%, transparent);
		background: transparent;
	}
	.ghost .chip {
		background: color-mix(in srgb, currentColor 12%, transparent);
	}
	.ghost:hover {
		border-color: currentColor;
	}
	@media (max-width: 560px) {
		.btn {
			--h: 50px;
		}
	}
</style>
