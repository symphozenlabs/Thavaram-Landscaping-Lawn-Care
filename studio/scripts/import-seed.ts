/**
 * One-time import of the website's bundled bilingual seed content into Sanity,
 * including the project photos in ../web/static/images.
 *
 *   npm run import-seed
 *
 * Safe to re-run: documents use fixed ids (createOrReplace) and each image is
 * uploaded once per run. Edit content in the Studio afterwards.
 *
 * To add new projects without touching anything else:
 *
 *   npm run import-seed -- --only=slug-a,slug-b
 *
 * creates/replaces only those project documents and sets just the `order`
 * field of the other projects to match the seed (Studio edits are kept).
 *
 * To create the "Website text & photos" documents from the built-in text:
 *
 *   npm run import-seed -- --text
 *
 * Only creates documents that do not exist yet, so Studio edits are never
 * overwritten.
 */
import { readFileSync, existsSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { getCliClient } from 'sanity/cli';
import { seedContent } from '../../web/src/lib/content/seed';
import { en } from '../../web/src/lib/i18n/en';
import { ta } from '../../web/src/lib/i18n/ta';
import { TEXT_PAGES, textFieldType } from '../../web/src/lib/content/text-pages';
import type { Picture } from '../../web/src/lib/content/types';

const client = getCliClient({ apiVersion: '2025-02-19' });
const STATIC = resolve(process.cwd(), '../web/static');
const uploaded = new Map<string, string>();
const onlyArg = process.argv.find((a) => a.startsWith('--only='));
const only = onlyArg ? new Set(onlyArg.slice('--only='.length).split(',').filter(Boolean)) : null;
const textOnly = process.argv.includes('--text');

/** Built-in English + Tamil text in the shape of the Studio fields. */
function textValue(e: unknown, t: unknown, key = 'item'): unknown {
	if (typeof e === 'string') return { _type: textFieldType(e), en: e, ta: typeof t === 'string' ? t : undefined };
	if (Array.isArray(e)) {
		if (typeof e[0] === 'string') return { _type: 'localeStringArray', en: e, ta: Array.isArray(t) ? t : undefined };
		return e.map((item, i) => ({
			_key: `${key}${i + 1}`,
			_type: `${key}Item`,
			...(textValue(item, Array.isArray(t) ? t[i] : undefined) as object)
		}));
	}
	if (e && typeof e === 'object') {
		const tObj = (t ?? {}) as Record<string, unknown>;
		return Object.fromEntries(Object.entries(e).map(([k, v]) => [k, textValue(v, tObj[k], k)]));
	}
	return undefined;
}

async function importText() {
	const tx = client.transaction();
	for (const page of TEXT_PAGES) {
		console.log('text', page.id);
		const doc: Record<string, unknown> = { _id: page.id, _type: page.id };
		for (const section of page.sections) doc[section] = textValue(en[section], ta[section], section);
		for (const img of page.images) doc[img.name] = await image(seedContent.images[img.name]);
		tx.createIfNotExists(doc as { _id: string; _type: string });
	}
	const res = await tx.commit();
	console.log(`Done: ${res.results.length} text documents checked (existing ones were left as they are).`);
}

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

	if (only) {
		const unknown = [...only].filter((slug) => !projects.some((p) => p.slug === slug));
		if (unknown.length) throw new Error(`Not in seed: ${unknown.join(', ')}`);
		const existing: string[] = await client.fetch('*[_type == "project"]._id');
		for (const p of projects) {
			const id = `project-${p.slug}`;
			if (!only.has(p.slug) && existing.includes(id)) tx.patch(id, (patch) => patch.set({ order: p.order }));
		}
	}

	if (!only) tx.createOrReplace({ _id: 'siteSettings', _type: 'siteSettings', ...settings, address: ls(settings.address) });

	for (const s of only ? [] : services) {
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

	for (const p of only ? projects.filter((x) => only.has(x.slug)) : projects) {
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

	(only ? [] : clients).forEach((c, i) => {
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

(textOnly ? importText() : run()).catch((err) => {
	console.error(err);
	process.exit(1);
});
