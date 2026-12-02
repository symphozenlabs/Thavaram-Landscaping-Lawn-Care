/**
 * One-time import of the website's bundled bilingual seed content into Sanity,
 * including the project photos in ../web/static/images.
 *
 *   npm run import-seed
 *
 * Safe to re-run: documents use fixed ids (createOrReplace) and each image is
 * uploaded once per run. Edit content in the Studio afterwards.
 */
import { readFileSync, existsSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { getCliClient } from 'sanity/cli';
import { seedContent } from '../../web/src/lib/content/seed';
import type { Picture } from '../../web/src/lib/content/types';

const client = getCliClient({ apiVersion: '2025-02-19' });
const STATIC = resolve(process.cwd(), '../web/static');
const uploaded = new Map<string, string>();

async function image(pic: Picture | undefined) {
	if (!pic) return undefined;
	// Prefer the largest local rendition.
	const large = pic.src.replace(/-800\.webp$/, '-1600.webp');
	const file = [large, pic.src].map((p) => resolve(STATIC, `.${p}`)).find((p) => existsSync(p));
	if (!file) {
		console.warn('  missing image file for', pic.src);
		return undefined;
	}
	let ref = uploaded.get(file);
	if (!ref) {
		const asset = await client.assets.upload('image', readFileSync(file), { filename: basename(file) });
		ref = asset._id;
		uploaded.set(file, ref);
		console.log('  uploaded', basename(file));
	}
	return { _type: 'localeImage', asset: { _type: 'reference', _ref: ref }, alt: { _type: 'localeString', ...pic.alt } };
}

const ls = (v: { en: string; ta?: string | null }) => ({ _type: 'localeString', en: v.en, ta: v.ta ?? undefined });
const lt = (v: { en: string; ta?: string | null }) => ({ _type: 'localeText', en: v.en, ta: v.ta ?? undefined });
const la = (v: { en: string[]; ta?: string[] | null }) => ({ _type: 'localeStringArray', en: v.en, ta: v.ta ?? undefined });

async function run() {
	const { settings, services, projects, clients } = seedContent;
	const tx = client.transaction();

	tx.createOrReplace({ _id: 'siteSettings', _type: 'siteSettings', ...settings, address: ls(settings.address) });

	for (const s of services) {
		console.log('service', s.slug);
		tx.createOrReplace({
			_id: `service-${s.slug}`,
			_type: 'service',
			slug: { _type: 'slug', current: s.slug },
			order: s.order,
			title: ls(s.title),
			subtitle: ls(s.subtitle),
			summary: lt(s.summary),
			body: lt(s.body),
			features: la(s.features),
			image: await image(s.image)
		});
	}

	for (const p of projects) {
		console.log('project', p.slug);
		const gallery = [];
		for (const g of p.gallery) {
			const img = await image(g);
			if (img) gallery.push({ ...img, _key: basename(g.src).replace(/\W/g, '') });
		}
		tx.createOrReplace({
			_id: `project-${p.slug}`,
			_type: 'project',
			slug: { _type: 'slug', current: p.slug },
			order: p.order,
			featured: p.featured,
			category: p.category,
			title: ls(p.title),
			location: ls(p.location),
			summary: lt(p.summary),
			scope: la(p.scope),
			cover: await image(p.cover),
			gallery,
			before: await image(p.before),
			after: await image(p.after)
		});
	}

	clients.forEach((c, i) => {
		tx.createOrReplace({
			_id: `client-${i + 1}`,
			_type: 'client',
			name: c.name,
			note: c.note ? ls(c.note) : undefined,
			order: i + 1
		});
	});

	const res = await tx.commit();
	console.log(`Done: ${res.results.length} documents written.`);
}

run().catch((err) => {
	console.error(err);
	process.exit(1);
});
