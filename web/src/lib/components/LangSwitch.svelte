<!-- Language toggle: links to the same page in the other language. -->
<script lang="ts">
	import { page } from '$app/state';
	import { getI18n, localeTags, otherLocale, switchLocalePath } from '#lib/i18n/index.ts';

	let { class: className = '' }: { class?: string } = $props();
	const i18n = getI18n();
	const to = $derived(otherLocale(i18n.lang));
	const href = $derived(switchLocalePath(page.url.pathname, to) + page.url.search);
</script>

<a
	{href}
	class="lang {className}"
	hreflang={localeTags[to]}
	lang={to}
	data-sveltekit-reset="false"
	aria-label={i18n.t.a11y.switchLanguage}
	data-cursor={i18n.t.lang.other}
>
	<span class="opt" class:on={i18n.lang === 'en'} lang="en">EN</span>
	<span class="track" aria-hidden="true"><span class="knob" class:right={i18n.lang === 'ta'}></span></span>
	<span class="opt tamil" class:on={i18n.lang === 'ta'} lang="ta">த</span>
</a>

<style>
	.lang {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		height: 44px;
		padding: 0 14px;
		border-radius: 999px;
		border: 1px solid var(--line-ink);
		background: rgb(27 27 24 / 0.35);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		transition: border-color 0.3s var(--ease-std);
	}
	.lang:hover {
		border-color: var(--gold);
	}
	.opt {
		color: var(--on-ink-40);
		transition: color 0.3s var(--ease-std);
		line-height: 1;
	}
	.opt.on {
		color: var(--ivory);
	}
	.tamil {
		font-size: 1rem;
		letter-spacing: 0;
	}
	.track {
		position: relative;
		width: 30px;
		height: 16px;
		border-radius: 999px;
		background: rgb(244 239 225 / 0.12);
	}
	.knob {
		position: absolute;
		top: 2px;
		left: 2px;
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background: var(--gold);
		transition: transform 0.5s var(--ease-out);
	}
	.knob.right {
		transform: translateX(14px);
	}
</style>
