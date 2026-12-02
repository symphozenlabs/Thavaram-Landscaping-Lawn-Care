<script lang="ts">
	type Name = 'arrow' | 'arrow-up-right' | 'phone' | 'whatsapp' | 'mail' | 'instagram' | 'star' | 'pin' | 'close' | 'google' | 'plus';
	let { name, size = 18, class: className = '' }: { name: Name; size?: number; class?: string } = $props();
</script>

<svg class="icon {className}" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
	{#if name === 'arrow'}
		<path d="M4 12h15M13 6l6 6-6 6" />
	{:else if name === 'arrow-up-right'}
		<path d="M7 17 17 7M8 7h9v9" />
	{:else if name === 'phone'}
		<path d="M5 4h3.5l1.6 4.2-2.2 1.4a11 11 0 0 0 6.5 6.5l1.4-2.2L20 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
	{:else if name === 'whatsapp'}
		<path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8 19z" />
		<path d="M9 8.6c0 3 2.4 5.9 5.6 6.6l1.1-1.3-1.8-.9-.8.8a5 5 0 0 1-2.6-2.6l.8-.8-.9-1.8L9 9.5" />
	{:else if name === 'mail'}
		<rect x="3" y="5" width="18" height="14" rx="2.5" />
		<path d="m4 7 8 6 8-6" />
	{:else if name === 'instagram'}
		<rect x="3.5" y="3.5" width="17" height="17" rx="5" />
		<circle cx="12" cy="12" r="4" />
		<circle cx="17.3" cy="6.7" r="0.9" class="fill" />
	{:else if name === 'star'}
		<path class="fill" d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
	{:else if name === 'pin'}
		<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
		<circle cx="12" cy="9.5" r="2.5" />
	{:else if name === 'close'}
		<path d="M6 6l12 12M18 6 6 18" />
	{:else if name === 'plus'}
		<path d="M12 5v14M5 12h14" />
	{:else if name === 'google'}
		<path d="M20 12.2c0-.6-.1-1.2-.2-1.7H12v3.3h4.5a4 4 0 0 1-1.7 2.6v2.1h2.8c1.6-1.5 2.4-3.7 2.4-6.3Z" />
		<path d="M12 20.5c2.3 0 4.2-.8 5.6-2l-2.8-2.1c-.8.5-1.7.8-2.8.8-2.2 0-4-1.5-4.7-3.4H4.4v2.2a8.5 8.5 0 0 0 7.6 4.5Z" />
		<path d="M7.3 13.8a5 5 0 0 1 0-3.4V8.2H4.4a8.5 8.5 0 0 0 0 7.8Z" />
		<path d="M12 6.8c1.2 0 2.4.4 3.2 1.3l2.5-2.5A8.5 8.5 0 0 0 4.4 8.2l2.9 2.2c.7-2 2.5-3.6 4.7-3.6Z" />
	{/if}
</svg>

<style>
	.icon {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
		flex: none;
	}
	.icon :global(.fill) {
		fill: currentColor;
		stroke: none;
	}
</style>
