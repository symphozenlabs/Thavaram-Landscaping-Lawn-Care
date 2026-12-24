import { fail } from '@sveltejs/kit';
import { SANITY_API_TOKEN } from '$app/env/private';
import { getContent, getSanityClient } from '#lib/server/content.ts';
import { applyText, isLocale } from '#lib/i18n/index.ts';
import type { Actions } from './$types';

type EnquiryValues = { name: string; phone: string; email: string; type: string; location: string; message: string };
type FieldError = 'required' | 'invalidPhone' | 'invalidEmail';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v: FormDataEntryValue | null, max: number) => String(v ?? '').trim().slice(0, max);

export const actions: Actions = {
	default: async ({ request, params }) => {
		const form = await request.formData();
		const lang = isLocale(params.lang) ? params.lang : 'en';

		const values: EnquiryValues = {
			name: clip(form.get('name'), 120),
			phone: clip(form.get('phone'), 32),
			email: clip(form.get('email'), 160),
			type: clip(form.get('type'), 80),
			location: clip(form.get('location'), 160),
			message: clip(form.get('message'), 3000)
		};

		// Honeypot: real people never see or fill this field. Pretend success.
		if (clip(form.get('website'), 200)) return { success: true };

		const errors: Partial<Record<keyof EnquiryValues, FieldError>> = {};
		if (!values.name) errors.name = 'required';
		const digits = values.phone.replace(/\D/g, '');
		if (!values.phone) errors.phone = 'required';
		else if (digits.length < 10 || digits.length > 13) errors.phone = 'invalidPhone';
		if (values.email && !EMAIL.test(values.email)) errors.email = 'invalidEmail';
		if (Object.keys(errors).length) return fail(400, { errors, values });

		const client = getSanityClient(SANITY_API_TOKEN);
		if (client && SANITY_API_TOKEN) {
			try {
				await client.create({
					_type: 'enquiry',
					...values,
					language: lang,
					status: 'new',
					submittedAt: new Date().toISOString(),
					source: 'website'
				});
			} catch (err) {
				console.error('[contact] failed to save enquiry', err);
				return fail(502, { failed: true, values });
			}
		} else {
			// No write token configured: log so the enquiry is never silently lost in dev.
			console.info('[contact] enquiry (no SANITY_API_TOKEN set, not stored):', values);
		}

		const t = applyText(lang, (await getContent()).text).contact;
		return { success: true, name: values.name, summary: summarise(values, t) };
	}
};

/** Plain-text summary reused for the WhatsApp follow-up link. */
function summarise(v: EnquiryValues, t: ReturnType<typeof applyText>['contact']) {
	return [t.whatsappMessage, `${t.name}: ${v.name}`, v.type && `${t.projectType}: ${v.type}`, v.location && `${t.location}: ${v.location}`, v.message]
		.filter(Boolean)
		.join('\n');
}
