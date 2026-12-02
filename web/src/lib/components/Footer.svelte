<script lang="ts">
	import { getI18n } from '#lib/i18n/index.ts';
	import { scrollToTop } from '#lib/motion/index.ts';
	import type { SiteSettings } from '#lib/content/types.ts';
	import Logo from './Logo.svelte';
	import KolamBand from './KolamBand.svelte';
	import LangSwitch from './LangSwitch.svelte';
	import Icon from './Icon.svelte';

	let { settings }: { settings: SiteSettings } = $props();
	const i18n = getI18n();
	const year = new Date().getFullYear();

	const links = $derived([
		{ path: '/', label: i18n.t.nav.home },
		{ path: '/about', label: i18n.t.nav.studio },
		{ path: '/services', label: i18n.t.nav.services },
		{ path: '/projects', label: i18n.t.nav.projects },
		{ path: '/contact', label: i18n.t.nav.contact }
	]);
</script>

<footer class="footer theme-deep">
	<KolamBand cols={40} seed={9} />

	<div class="shell grid">
		<div class="brand">
			<Logo variant="stacked" class="logo" title={i18n.t.meta.siteName} />
			<p class="tag">{i18n.t.footer.tagline}</p>
		</div>

		<nav class="col" aria-label={i18n.t.footer.explore}>
			<h2 class="label">{i18n.t.footer.explore}</h2>
			<ul>
				{#each links as link (link.path)}
					<li><a class="ul" href={i18n.href(link.path)}>{link.label}</a></li>
				{/each}
			</ul>
		</nav>

		<div class="col">
			<h2 class="label">{i18n.t.footer.reach}</h2>
			<ul class="reach">
				<li><a class="ul" href="tel:{settings.phone}"><Icon name="phone" size={16} /> {settings.phoneDisplay}</a></li>
				<li>
					<a class="ul" href="https://wa.me/{settings.whatsapp}" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={16} /> {i18n.t.common.whatsapp}</a>
				</li>
				<li><a class="ul" href="mailto:{settings.email}"><Icon name="mail" size={16} /> {settings.email}</a></li>
				<li>
					<a class="ul" href={settings.instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram" size={16} /> {settings.instagramHandle}</a>
				</li>
				<li>
					<a class="ul" href={settings.googleReviews} target="_blank" rel="noopener noreferrer"><Icon name="star" size={16} /> {i18n.t.common.googleReviews}</a>
				</li>
			</ul>
		</div>

		<address class="col addr">
			<h2 class="label">{i18n.t.contact.addressLabel}</h2>
			<p>{i18n.l(settings.address)}</p>
			<a class="ul map" href={settings.mapsUrl} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={16} /> {i18n.t.common.directions}</a>
		</address>
	</div>

	<div class="giant" aria-hidden="true">
		<span class="tamil">தாவரம்</span>
	</div>

	<div class="shell bottom">
		<p>© {year} Thavaram Landscaping &amp; Lawn Care. {i18n.t.footer.rights}</p>
		<p class="thanks"><span class="tamil">{i18n.t.footer.thanks}</span> · {i18n.t.footer.thanksMeaning}</p>
		<div class="bottom-actions">
			<LangSwitch />
			<button class="top" onclick={() => scrollToTop()}>{i18n.t.footer.backToTop} ↑</button>
		</div>
	</div>
</footer>

<style>
	.footer {
		position: relative;
		overflow: hidden;
		padding-top: 24px;
		padding-bottom: max(24px, env(safe-area-inset-bottom));
		--kolam-color: rgb(219 182 113 / 0.55);
	}
	.grid {
		display: grid;
		grid-template-columns: 1.3fr 0.8fr 1.1fr 1fr;
		gap: 48px;
		padding-top: clamp(64px, 8vw, 112px);
		padding-bottom: 48px;
	}
	.brand :global(.logo) {
		width: min(240px, 60%);
		--logo-ink: var(--ivory);
	}
	.tag {
		margin-top: 24px;
		max-width: 22rem;
		color: var(--on-ink-60);
		font-size: 0.95rem;
	}
	.label {
		color: var(--gold);
		margin-bottom: 20px;
	}
	.col ul {
		display: grid;
		gap: 10px;
	}
	.col a,
	.col p {
		color: var(--on-ink-80);
		font-size: 0.95rem;
	}
	.reach a,
	.map {
		display: inline-flex;
		align-items: center;
		gap: 10px;
	}
	.addr {
		font-style: normal;
	}
	.addr p {
		max-width: 18rem;
		margin-bottom: 14px;
	}
	.ul {
		position: relative;
		transition: color 0.3s var(--ease-std);
	}
	.ul:hover {
		color: var(--ivory);
	}
	.giant {
		position: relative;
		text-align: center;
		line-height: 0.9;
		font-size: clamp(5rem, 21vw, 22rem);
		font-weight: 300;
		color: transparent;
		-webkit-text-stroke: 1px rgb(219 182 113 / 0.32);
		user-select: none;
		margin-block: 8px 0;
		white-space: nowrap;
		height: 0.95em;
		overflow: hidden;
	}
	.bottom {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 16px 32px;
		padding-top: 24px;
		border-top: 1px solid var(--line-ink);
		color: var(--on-ink-40);
		font-size: 0.82rem;
		background: var(--ink-deep);
		padding-right: calc(var(--gutter) + 72px);
	}
	.thanks .tamil {
		color: var(--gold);
		font-size: 1rem;
	}
	.bottom-actions {
		display: flex;
		align-items: center;
		gap: 16px;
	}
	.top {
		min-height: 44px;
		color: var(--on-ink-60);
		transition: color 0.3s var(--ease-std);
	}
	.top:hover {
		color: var(--gold);
	}
	@media (max-width: 960px) {
		.grid {
			grid-template-columns: 1fr 1fr;
		}
		.brand {
			grid-column: 1 / -1;
		}
	}
	@media (max-width: 560px) {
		.grid {
			grid-template-columns: 1fr;
			gap: 36px;
		}
	}
</style>
