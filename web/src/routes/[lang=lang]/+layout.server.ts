import type { LayoutServerLoad } from './$types';
import { getContent } from '#lib/server/content.ts';

export const load: LayoutServerLoad = async ({ params, cookies }) => {
	cookies.set('lang', params.lang, { path: '/', maxAge: 60 * 60 * 24 * 365, httpOnly: false, sameSite: 'lax' });
	const content = await getContent();
	return { lang: params.lang, content };
};
