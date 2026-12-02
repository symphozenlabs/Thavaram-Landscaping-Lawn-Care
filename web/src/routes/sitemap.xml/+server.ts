import { PUBLIC_SITE_URL } from '$app/env/public';
import { getContent } from '#lib/server/content.ts';
import { localeTags, localizePath, locales } from '#lib/i18n/index.ts';
import type { RequestHandler } from './$types';

/** Every page in both languages, each listing its alternates (hreflang). */
export const GET: RequestHandler = async () => {
	const content = await getContent();
	const paths = [
		'/',
		'/about',
		'/services',
		'/projects',
		'/contact',
		...content.services.map((s) => `/services/${s.slug}`),
		...content.projects.map((p) => `/projects/${p.slug}`)
	];

	const urls = paths.flatMap((path) =>
		locales.map((lang) => {
			const alternates = locales
				.map((alt) => `<xhtml:link rel="alternate" hreflang="${localeTags[alt]}" href="${PUBLIC_SITE_URL}${localizePath(path, alt)}"/>`)
				.join('');
			const xDefault = `<xhtml:link rel="alternate" hreflang="x-default" href="${PUBLIC_SITE_URL}${localizePath(path, 'en')}"/>`;
			const priority = path === '/' ? '1.0' : path.split('/').length > 2 ? '0.7' : '0.8';
			return `<url><loc>${PUBLIC_SITE_URL}${localizePath(path, lang)}</loc>${alternates}${xDefault}<changefreq>monthly</changefreq><priority>${priority}</priority></url>`;
		})
	);

	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' }
	});
};
