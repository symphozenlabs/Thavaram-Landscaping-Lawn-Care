import type { Handle } from '@sveltejs/kit/hooks';
import { defaultLocale, isLocale } from '#lib/i18n/index.ts';

/**
 * Sets <html lang> from the first path segment so screen readers, hyphenation
 * and the Tamil font stack switch correctly on server-rendered HTML.
 */
export const handle: Handle = async ({ event, resolve }) => {
	const segment = event.url.pathname.split('/')[1];
	const lang = isLocale(segment) ? segment : defaultLocale;
	event.locals.lang = lang;

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang),
		preload: ({ type }) => type === 'font' || type === 'js' || type === 'css'
	});
};
