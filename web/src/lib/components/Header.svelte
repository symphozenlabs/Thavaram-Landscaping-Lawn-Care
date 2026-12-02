<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { delocalizePath, getI18n } from '#lib/i18n/index.ts';
	import { lockScroll } from '#lib/motion/index.ts';
	import type { SiteSettings } from '#lib/content/types.ts';
	import Logo from './Logo.svelte';
	import LangSwitch from './LangSwitch.svelte';
	import Button from './Button.svelte';
	import Kolam from './Kolam.svelte';
	import Icon from './Icon.svelte';

	let { settings }: { settings: SiteSettings } = $props();
	const i18n = getI18n();

	const links = $derived([
		{ path: '/about', label: i18n.t.nav.studio },
		{ path: '/services', label: i18n.t.nav.services },
		{ path: '/projects', label: i18n.t.nav.projects },
		{ path: '/contact', label: i18n.t.nav.contact }
	]);

	const current = $derived(delocalizePath(page.url.pathname));
	const isActive = (path: string) => current === path || current.startsWith(path + '/');

	let open = $state(false);
	let scrolled = $state(false);
	let hidden = $state(false);
	let lastY = 0;

	function onscroll() {
		const y = window.scrollY;
		scrolled = y > 40;
		// Hide on a real downward scroll, show on an upward one; tiny movements
		// (e.g. the tail of a smooth scroll) keep the current state.
		if (open || y <= 400 || y < lastY - 2) hidden = false;
		else if (y > lastY + 2) hidden = true;
		lastY = y;
	}

	function toggle(next = !open) {
		open = next;
		lockScroll(open);
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && open) toggle(false);
	}

	afterNavigate(() => {
		if (open) toggle(false);
		hidden = false;
	});

	// Let sticky elements (e.g. the projects filter bar) follow the header.
	$effect(() => {
		document.documentElement.toggleAttribute('data-header-hidden', hidden);
		return () => document.documentElement.removeAttribute('data-header-hidden');
	});
</script>

<svelte:window {onscroll} {onkeydown} />

<header class="header" class:scrolled class:hidden class:open>
	<div class="bar shell">
		<a href={i18n.href('/')} class="brand" aria-label={i18n.t.a11y.logo} data-cursor-hide>
			<Logo variant="inline" class="brand-logo" />
		</a>

		<nav class="nav" aria-label={i18n.t.a11y.primaryNav}>
			<ul>
				{#each links as link (link.path)}
					<li>
						<a href={i18n.href(link.path)} aria-current={isActive(link.path) ? 'page' : undefined}>
							<span>{link.label}</span>
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="actions">
			<LangSwitch />
			<Button href={i18n.href('/contact')} class="cta" icon="arrow-up-right">{i18n.t.nav.cta}</Button>
			<button class="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? i18n.t.a11y.closeMenu : i18n.t.a11y.openMenu} onclick={() => toggle()}>
				<span></span><span></span>
			</button>
		</div>
	</div>
</header>

<div id="menu" class="menu" class:open aria-hidden={!open} inert={!open}>
	<div class="menu-kolam" aria-hidden="true">
		{#if open}
			<Kolam cols={9} shape="diamond" seed={21} draw="load" duration={2.4} strokeWidth={1.4} dotRadius={1.6} />
		{/if}
	</div>
	<nav class="menu-nav shell" aria-label={i18n.t.a11y.primaryNav}>
		<ul>
			<li style:--i="0"><a href={i18n.href('/')}><span class="idx num">00</span>{i18n.t.nav.home}</a></li>
			{#each links as link, i (link.path)}
				<li style:--i={i + 1}>
					<a href={i18n.href(link.path)} aria-current={isActive(link.path) ? 'page' : undefined}>
						<span class="idx num">0{i + 1}</span>{link.label}
					</a>
				</li>
			{/each}
		</ul>
		<div class="menu-foot">
			<a href="tel:{settings.phone}"><Icon name="phone" /> {settings.phoneDisplay}</a>
			<a href="https://wa.me/{settings.whatsapp}" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" /> {i18n.t.common.whatsapp}</a>
			<a href={settings.instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram" /> {settings.instagramHandle}</a>
		</div>
	</nav>
</div>

<style>
	.header {
		position: fixed;
		inset: 0 0 auto;
		z-index: 100;
		transition:
			transform 0.6s var(--ease-out),
			background-color 0.4s var(--ease-std);
	}
	.header::before {
		content: '';
		position: absolute;
		inset: 0;
		background: rgb(18 18 15 / 0.72);
		backdrop-filter: blur(18px) saturate(1.2);
		-webkit-backdrop-filter: blur(18px) saturate(1.2);
		border-bottom: 1px solid var(--line-ink);
		opacity: 0;
		transition: opacity 0.4s var(--ease-std);
	}
	.header.scrolled::before {
		opacity: 1;
	}
	.header.open::before {
		opacity: 0;
	}
	.header.hidden {
		transform: translateY(-110%);
	}
	.bar {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 24px;
		height: var(--header-h);
		transition: height 0.4s var(--ease-out);
	}
	.scrolled .bar {
		height: 72px;
	}
	.brand {
		display: inline-flex;
		align-items: center;
		font-size: 30px;
		color: var(--ivory);
	}
	.brand :global(.brand-logo) {
		height: 1em;
	}
	.nav ul {
		display: flex;
		gap: 4px;
		padding: 5px;
		border-radius: 999px;
		border: 1px solid var(--line-ink);
		background: rgb(27 27 24 / 0.35);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
	}
	.nav a {
		position: relative;
		display: block;
		padding: 9px 18px;
		border-radius: 999px;
		font-size: 0.88rem;
		font-weight: 500;
		color: var(--on-ink-80);
		transition:
			color 0.3s var(--ease-std),
			background-color 0.3s var(--ease-std);
	}
	.nav a:hover {
		color: var(--ivory);
		background: rgb(244 239 225 / 0.07);
	}
	.nav a[aria-current='page'] {
		color: var(--ink);
		background: var(--ivory);
	}
	.actions {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.burger {
		display: none;
		position: relative;
		width: 48px;
		height: 48px;
		border-radius: 50%;
		border: 1px solid var(--line-ink);
		background: rgb(27 27 24 / 0.35);
	}
	.burger span {
		position: absolute;
		left: 15px;
		right: 15px;
		height: 1.5px;
		background: var(--ivory);
		transition: transform 0.5s var(--ease-out);
	}
	.burger span:first-child {
		transform: translateY(-4px);
	}
	.burger span:last-child {
		transform: translateY(4px);
	}
	.open .burger span:first-child {
		transform: rotate(45deg);
	}
	.open .burger span:last-child {
		transform: rotate(-45deg);
	}

	/* Mobile menu overlay */
	.menu {
		position: fixed;
		inset: 0;
		z-index: 90;
		background: var(--ink-deep);
		clip-path: inset(0 0 100% 0);
		transition: clip-path 0.8s var(--ease-in-out);
		display: flex;
		align-items: flex-end;
		padding-bottom: max(40px, env(safe-area-inset-bottom));
		overflow: hidden;
	}
	.menu.open {
		clip-path: inset(0 0 0 0);
	}
	.menu-kolam {
		position: absolute;
		right: -18%;
		top: 8%;
		width: min(90vw, 640px);
		opacity: 0.28;
	}
	.menu-nav {
		position: relative;
	}
	.menu-nav ul {
		display: grid;
		gap: 4px;
	}
	.menu-nav li {
		overflow: hidden;
	}
	.menu-nav li a {
		display: flex;
		align-items: baseline;
		gap: 16px;
		font-family: var(--font-display);
		font-weight: 300;
		font-size: calc(clamp(2.6rem, 11vw, 5rem) * (0.35 + var(--display-scale) * 0.65));
		line-height: 1.12;
		transform: translateY(110%);
		transition: transform 0.9s var(--ease-out);
		transition-delay: calc(0.25s + var(--i) * 60ms);
	}
	.menu.open li a {
		transform: none;
	}
	.menu-nav li a[aria-current='page'] {
		color: var(--gold);
	}
	.idx {
		font-family: var(--font-body);
		font-size: 0.75rem;
		color: var(--gold);
		letter-spacing: 0.1em;
	}
	.menu-foot {
		display: flex;
		flex-wrap: wrap;
		gap: 12px 24px;
		margin-top: 40px;
		padding-top: 24px;
		border-top: 1px solid var(--line-ink);
		color: var(--on-ink-80);
		font-size: 0.92rem;
	}
	.menu-foot a {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
	}

	@media (max-width: 1080px) {
		.nav {
			display: none;
		}
		.burger {
			display: block;
		}
	}
	@media (max-width: 640px) {
		.actions :global(.cta) {
			display: none;
		}
		.brand {
			font-size: 24px;
		}
	}
	@media (min-width: 1081px) {
		.menu {
			display: none;
		}
	}
</style>
