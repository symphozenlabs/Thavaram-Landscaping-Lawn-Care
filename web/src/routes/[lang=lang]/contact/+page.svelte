<script lang="ts">
	import type { PageProps } from './$types';
	import { enhance } from '$app/forms';
	import { PUBLIC_SITE_URL } from '$app/env/public';
	import { getI18n } from '#lib/i18n/index.ts';
	import { reveal } from '#lib/motion/attachments.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Button from '#lib/components/Button.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Kolam from '#lib/components/Kolam.svelte';

	let { data, form }: PageProps = $props();
	const i18n = getI18n();
	const c = $derived(i18n.t.contact);
	const s = $derived(data.content.settings);

	let sending = $state(false);
	let dismissed = $state(false);
	const success = $derived(Boolean(form && 'success' in form && form.success) && !dismissed);
	const errors = $derived<Record<string, string>>(form && 'errors' in form && form.errors ? (form.errors as Record<string, string>) : {});
	const failed = $derived(Boolean(form && 'failed' in form && form.failed));
	const values = $derived<Record<string, string>>(form && 'values' in form && form.values ? (form.values as Record<string, string>) : {});

	const errorText = (code?: string) =>
		code === 'invalidPhone' ? c.invalidPhone : code === 'invalidEmail' ? c.invalidEmail : code ? c.required : '';

	const waBase = $derived(`https://wa.me/${s.whatsapp}?text=`);
	const waFollowUp = $derived(
		waBase + encodeURIComponent(form && 'summary' in form && typeof form.summary === 'string' ? form.summary : c.whatsappMessage)
	);

	const jsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'ContactPage',
		url: `${PUBLIC_SITE_URL}${i18n.href('/contact')}`,
		about: { '@id': `${PUBLIC_SITE_URL}/#business` }
	});

	function focusFirstError(node: HTMLFormElement) {
		const el = node.querySelector<HTMLElement>('[aria-invalid="true"]');
		el?.focus();
	}
</script>

<Seo title={c.metaTitle} description={c.intro} {jsonLd} />

<PageHero eyebrow={c.eyebrow} title={c.title} lede={c.intro} crumbs={[{ label: i18n.t.nav.contact }]} kolamSeed={27}>
	<Button href="tel:{s.phone}" variant="ghost" size="lg" icon="phone">{s.phoneDisplay}</Button>
	<Button href="{waBase}{encodeURIComponent(c.whatsappMessage)}" external variant="ghost" size="lg" icon="whatsapp">{i18n.t.common.whatsapp}</Button>
</PageHero>

<section class="contact theme-cream pulli sheet section" aria-label={c.metaTitle}>
	<div class="shell grid">
		<div class="form-col">
			{#if success}
				<div class="done" role="status">
					<div class="done-kolam" aria-hidden="true">
						<Kolam cols={7} shape="diamond" seed={2} draw="load" duration={2.6} strokeWidth={1.6} dotRadius={1.9} />
					</div>
					<p class="h3 done-title">{c.success}</p>
					<p class="done-sub">{c.successWhatsapp}</p>
					<div class="done-ctas">
						<Button href={waFollowUp} external icon="whatsapp">{i18n.t.common.whatsapp}</Button>
						<Button variant="dark" icon="none" onclick={() => (dismissed = true)}>{c.sendAnother}</Button>
					</div>
				</div>
			{:else}
				<form
					method="POST"
					novalidate
					{@attach reveal()}
					use:enhance={() => {
						sending = true;
						dismissed = false;
						return async ({ update, formElement, result }) => {
							await update({ reset: result.type === 'success' });
							sending = false;
							if (result.type === 'failure') requestAnimationFrame(() => focusFirstError(formElement));
						};
					}}
				>
					{#if Object.keys(errors).length}
						<p class="banner" role="alert">{c.error}</p>
					{:else if failed}
						<p class="banner" role="alert">{c.failed}</p>
					{/if}

					<fieldset class="types">
						<legend class="label">{c.projectType}</legend>
						<div class="chips">
							{#each c.types as type (type)}
								<label class="chip">
									<input type="radio" name="type" value={type} checked={values.type === type} />
									<span>{type}</span>
								</label>
							{/each}
						</div>
					</fieldset>

					<div class="fields">
						<div class="field" class:bad={errors.name}>
							<input id="f-name" name="name" type="text" autocomplete="name" placeholder=" " required value={values.name ?? ''} aria-invalid={errors.name ? 'true' : undefined} aria-describedby={errors.name ? 'e-name' : undefined} />
							<label for="f-name">{c.name} <span aria-hidden="true">*</span></label>
							{#if errors.name}<span class="err" id="e-name">{errorText(errors.name)}</span>{/if}
						</div>
						<div class="field" class:bad={errors.phone}>
							<input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder=" " required value={values.phone ?? ''} aria-invalid={errors.phone ? 'true' : undefined} aria-describedby={errors.phone ? 'e-phone' : undefined} />
							<label for="f-phone">{c.phone} <span aria-hidden="true">*</span></label>
							{#if errors.phone}<span class="err" id="e-phone">{errorText(errors.phone)}</span>{/if}
						</div>
						<div class="field" class:bad={errors.email}>
							<input id="f-email" name="email" type="email" autocomplete="email" placeholder=" " value={values.email ?? ''} aria-invalid={errors.email ? 'true' : undefined} aria-describedby={errors.email ? 'e-email' : undefined} />
							<label for="f-email">{c.email}</label>
							{#if errors.email}<span class="err" id="e-email">{errorText(errors.email)}</span>{/if}
						</div>
						<div class="field">
							<input id="f-location" name="location" type="text" autocomplete="address-level2" placeholder=" " value={values.location ?? ''} />
							<label for="f-location">{c.location}</label>
						</div>
						<div class="field wide">
							<textarea id="f-message" name="message" rows="4" placeholder={c.messagePlaceholder}>{values.message ?? ''}</textarea>
							<label for="f-message" class="static">{c.message}</label>
						</div>
					</div>

					<!-- Honeypot -->
					<div class="hp" aria-hidden="true">
						<label for="f-website">Website</label>
						<input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off" />
					</div>

					<div class="submit-row">
						<Button type="submit" variant="dark" size="lg" icon="arrow-up-right" disabled={sending}>
							{sending ? c.sending : c.submit}
						</Button>
						<p class="privacy">{c.privacy}</p>
					</div>
				</form>
			{/if}
		</div>

		<aside class="card theme-ink" aria-labelledby="details-title" {@attach reveal({ delay: 0.1 })}>
			<div class="card-kolam" aria-hidden="true">
				<Kolam cols={9} shape="diamond" seed={33} draw="inview" duration={3.2} strokeWidth={1.3} dotRadius={1.5} />
			</div>
			<h2 class="h3" id="details-title">{c.detailsTitle}</h2>
			<dl class="details">
				<div>
					<dt class="label">{c.addressLabel}</dt>
					<dd>
						<address>{i18n.l(s.address)}</address>
						<a class="link" href={s.mapsUrl} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={15} /> {i18n.t.common.directions}</a>
					</dd>
				</div>
				<div>
					<dt class="label">{c.phoneLabel}</dt>
					<dd>
						<a class="big" href="tel:{s.phone}">{s.phoneDisplay}</a>
						<a class="link" href="{waBase}{encodeURIComponent(c.whatsappMessage)}" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={15} /> {i18n.t.common.whatsapp}</a>
					</dd>
				</div>
				<div>
					<dt class="label">{c.emailLabel}</dt>
					<dd><a class="link" href="mailto:{s.email}"><Icon name="mail" size={15} /> {s.email}</a></dd>
				</div>
				<div>
					<dt class="label">{c.socialLabel}</dt>
					<dd class="social">
						<a class="link" href={s.instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram" size={15} /> {s.instagramHandle}</a>
						<a class="link" href={s.googleReviews} target="_blank" rel="noopener noreferrer"><Icon name="google" size={15} /> {i18n.t.common.googleReviews}</a>
					</dd>
				</div>
			</dl>
		</aside>
	</div>
</section>

<style>
	.grid {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
		gap: clamp(40px, 6vw, 112px);
		align-items: start;
	}
	form {
		display: grid;
		gap: clamp(32px, 4vw, 48px);
	}
	.banner {
		padding: 14px 20px;
		border-radius: 14px;
		background: rgb(160 60 40 / 0.1);
		color: #8a2f1c;
		border: 1px solid rgb(160 60 40 / 0.25);
	}
	.types {
		border: 0;
		padding: 0;
		margin: 0;
	}
	.types legend {
		color: var(--kolam);
		margin-bottom: 16px;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.chip {
		position: relative;
		cursor: pointer;
	}
	.chip input {
		position: absolute;
		opacity: 0;
		inset: 0;
		cursor: pointer;
	}
	.chip span {
		display: inline-block;
		padding: 10px 18px;
		border-radius: 999px;
		border: 1px solid var(--line-cream);
		background: rgb(255 255 255 / 0.4);
		font-size: 0.92rem;
		transition:
			background-color 0.35s var(--ease-out),
			color 0.35s,
			border-color 0.35s;
	}
	.chip:hover span {
		border-color: var(--kolam);
	}
	.chip input:checked + span {
		background: var(--ink);
		color: var(--ivory);
		border-color: var(--ink);
	}
	.chip input:focus-visible + span {
		outline: 2px solid var(--kolam);
		outline-offset: 3px;
	}
	.fields {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 28px 32px;
	}
	.field {
		position: relative;
		display: grid;
	}
	.field.wide {
		grid-column: 1 / -1;
	}
	.field input,
	.field textarea {
		width: 100%;
		padding: 26px 0 12px;
		border: 0;
		border-bottom: 1px solid rgb(31 28 22 / 0.28);
		background: transparent;
		font: inherit;
		font-size: 1.08rem;
		color: var(--text-dark);
		border-radius: 0;
		transition: border-color 0.3s;
	}
	.field textarea {
		resize: vertical;
		min-height: 120px;
		padding-top: 34px;
	}
	.field textarea::placeholder {
		color: rgb(31 28 22 / 0.35);
	}
	.field input:focus,
	.field textarea:focus {
		outline: none;
		border-color: var(--kolam);
	}
	.field::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		top: calc(100% - 2px);
		height: 2px;
		background: var(--kolam);
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.6s var(--ease-out);
		pointer-events: none;
	}
	.field:has(.err)::after {
		top: auto;
		bottom: 22px;
	}
	.field:focus-within::after {
		transform: scaleX(1);
	}
	.field label {
		position: absolute;
		left: 0;
		top: 26px;
		color: var(--muted-dark);
		pointer-events: none;
		transform-origin: left top;
		transition:
			transform 0.4s var(--ease-out),
			color 0.3s;
	}
	.field input:focus + label,
	.field input:not(:placeholder-shown) + label,
	.field label.static {
		transform: translateY(-22px) scale(0.78);
		color: var(--kolam);
	}
	.field label.static {
		top: 22px;
	}
	.field label span {
		color: var(--kolam);
	}
	.field.bad input {
		border-color: #a03c28;
	}
	.err {
		margin-top: 6px;
		font-size: 0.82rem;
		color: #8a2f1c;
	}
	.hp {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}
	.submit-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 16px 28px;
	}
	.privacy {
		font-size: 0.84rem;
		color: var(--muted-dark);
		max-width: 22rem;
	}

	/* Success */
	.done {
		display: grid;
		gap: 18px;
		justify-items: start;
		padding: clamp(32px, 4vw, 56px);
		border-radius: var(--radius);
		background: rgb(255 255 255 / 0.5);
		border: 1px solid var(--line-cream);
	}
	.done-kolam {
		width: 150px;
		margin-bottom: 8px;
		--kolam-color: var(--kolam);
		--kolam-dot: rgb(122 74 43 / 0.6);
	}
	.done-sub {
		color: var(--muted-dark);
	}
	.done-ctas {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 8px;
	}

	/* Details card */
	.card {
		position: sticky;
		top: calc(var(--header-h) + 24px);
		display: grid;
		gap: 28px;
		padding: clamp(28px, 3.4vw, 48px);
		border-radius: var(--radius);
		overflow: hidden;
		isolation: isolate;
		box-shadow: 0 40px 80px -40px rgb(30 20 10 / 0.5);
	}
	.card-kolam {
		position: absolute;
		z-index: -1;
		right: -30%;
		top: -20%;
		width: 360px;
		opacity: 0.35;
		--kolam-color: rgb(219 182 113 / 0.5);
		--kolam-dot: rgb(246 244 219 / 0.4);
	}
	.details {
		display: grid;
	}
	.details > div {
		display: grid;
		gap: 10px;
		padding-block: 18px;
		border-top: 1px solid var(--line-ink);
	}
	.details dt {
		color: var(--gold);
	}
	.details dd {
		display: grid;
		gap: 8px;
		justify-items: start;
	}
	address {
		font-style: normal;
		color: var(--on-ink-80);
		line-height: 1.6;
	}
	.big {
		font-family: var(--font-display);
		font-size: 1.9rem;
		font-variant-numeric: lining-nums;
		letter-spacing: -0.01em;
	}
	.link {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: var(--on-ink-80);
		transition: color 0.3s;
		word-break: break-word;
	}
	.link:hover,
	.big:hover {
		color: var(--gold);
	}
	@media (max-width: 900px) {
		.grid,
		.fields {
			grid-template-columns: 1fr;
		}
		.card {
			position: relative;
			top: 0;
		}
	}
</style>
