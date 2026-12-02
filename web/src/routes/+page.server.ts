import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { isLocale, negotiateLocale } from '#lib/i18n/index.ts';

/** "/" → "/en" or "/ta": remembered choice first, then the browser's languages. */
export const load: PageServerLoad = ({ cookies, request }) => {
	const saved = cookies.get('lang');
	const lang = isLocale(saved) ? saved : negotiateLocale(request.headers.get('accept-language'));
	redirect(307, `/${lang}`);
};
