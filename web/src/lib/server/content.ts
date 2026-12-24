/**
 * Content loader: Sanity when configured, bundled seed content otherwise.
 *
 * Every collection falls back to the seed independently, so the site never
 * renders an empty section while the client is still entering content.
 */
import { createClient, type SanityClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { PUBLIC_SANITY_DATASET, PUBLIC_SANITY_PROJECT_ID } from '$app/env/public';
import { dev } from '$app/env';
import { seedContent } from '#lib/content/seed.ts';
import type { Client, Picture, Project, Service, SiteContent, SiteSettings, Testimonial } from '#lib/content/types.ts';
import type { Localized, TextOverrides } from '#lib/i18n/index.ts';
import { TEXT_PAGES, type PageImage } from '#lib/content/text-pages.ts';

export const API_VERSION = '2025-02-19';

let client: SanityClient | null = null;
export function getSanityClient(token?: string): SanityClient | null {
	if (!PUBLIC_SANITY_PROJECT_ID) return null;
	if (token) {
		return createClient({
			projectId: PUBLIC_SANITY_PROJECT_ID,
			dataset: PUBLIC_SANITY_DATASET,
			apiVersion: API_VERSION,
			useCdn: false,
			token
		});
	}
	client ??= createClient({
		projectId: PUBLIC_SANITY_PROJECT_ID,
		dataset: PUBLIC_SANITY_DATASET,
		apiVersion: API_VERSION,
		useCdn: !dev
	});
	return client;
}

// ---------------------------------------------------------------------------
// GROQ
// ---------------------------------------------------------------------------

const IMAGE = `{
  "ref": asset._ref,
  hotspot,
  crop,
  alt,
  "dimensions": asset->metadata.dimensions{width, height}
}`;

const QUERY = `{
  "settings": *[_type == "siteSettings"][0]{
    phone, phoneDisplay, whatsapp, email, address, mapsUrl,
    instagram, instagramHandle, googleReviews, googleRating
  },
  "services": *[_type == "service" && defined(slug.current)] | order(order asc){
    "slug": slug.current, order, title, subtitle, summary, body, features,
    "image": image${IMAGE}
  },
  "projects": *[_type == "project" && defined(slug.current)] | order(order asc){
    "slug": slug.current, order, featured, category, title, location, summary, scope,
    "cover": cover${IMAGE},
    "gallery": gallery[]${IMAGE},
    "before": before${IMAGE},
    "after": after${IMAGE}
  },
  "testimonials": *[_type == "testimonial"] | order(order asc){ quote, name, role },
  "clients": *[_type == "client"] | order(order asc){ name, note },
  "pages": *[_type in $pageTypes && _id in $pageTypes]{
    ...,
    "heroImage": heroImage${IMAGE},
    "studioWall": studioWall${IMAGE},
    "studioDoorTa": studioDoorTa${IMAGE},
    "studioDoorEn": studioDoorEn${IMAGE}
  }
}`;
const PAGE_TYPES = TEXT_PAGES.map((p) => p.id);

type SanityImage = {
	ref?: string;
	hotspot?: { x: number; y: number };
	crop?: unknown;
	alt?: Localized;
	dimensions?: { width: number; height: number };
} | null;

type RawProject = Omit<Project, 'cover' | 'gallery' | 'before' | 'after'> & {
	cover: SanityImage;
	gallery: SanityImage[] | null;
	before: SanityImage;
	after: SanityImage;
};
type RawService = Omit<Service, 'image'> & { image: SanityImage };

type RawContent = {
	settings: Partial<SiteSettings> | null;
	services: RawService[];
	projects: RawProject[];
	testimonials: Testimonial[];
	clients: Client[];
	pages: (Record<string, unknown> & Partial<Record<PageImage, SanityImage>>)[] | null;
};

// ---------------------------------------------------------------------------
// Mapping
// ---------------------------------------------------------------------------

const WIDTHS = [640, 960, 1280, 1600, 2000];

function toPicture(img: SanityImage, fallbackAlt: Localized): Picture | undefined {
	if (!img?.ref || !PUBLIC_SANITY_PROJECT_ID) return undefined;
	const builder = createImageUrlBuilder({ projectId: PUBLIC_SANITY_PROJECT_ID, dataset: PUBLIC_SANITY_DATASET });
	// The builder needs the asset reference shape (plus crop/hotspot when set).
	const source = {
		asset: { _ref: img.ref },
		...(img.crop ? { crop: img.crop } : {}),
		...(img.hotspot ? { hotspot: img.hotspot } : {})
	};
	const base = builder.image(source as never).auto('format').quality(80);
	const width = img.dimensions?.width ?? 1600;
	const height = img.dimensions?.height ?? 1067;
	const widths = WIDTHS.filter((w) => w < width).concat(Math.min(width, 2400));
	return {
		src: base.width(Math.min(width, 1600)).url(),
		srcset: widths.map((w) => `${base.width(w).url()} ${w}w`).join(', '),
		width,
		height,
		alt: img.alt?.en ? img.alt : fallbackAlt,
		position: img.hotspot ? `${Math.round(img.hotspot.x * 100)}% ${Math.round(img.hotspot.y * 100)}%` : undefined
	};
}

function mapContent(raw: RawContent): SiteContent {
	const seed = seedContent;

	const services: Service[] = (raw.services ?? [])
		.map((s) => {
			const image = toPicture(s.image, s.title);
			return image ? { ...s, features: s.features ?? { en: [] }, image } : null;
		})
		.filter((s): s is Service => s !== null);

	const projects: Project[] = (raw.projects ?? [])
		.map((p) => {
			const cover = toPicture(p.cover, p.title);
			if (!cover) return null;
			return {
				...p,
				featured: Boolean(p.featured),
				scope: p.scope ?? { en: [] },
				cover,
				gallery: (p.gallery ?? []).map((g) => toPicture(g, p.title)).filter((g): g is Picture => !!g),
				before: toPicture(p.before, p.title),
				after: toPicture(p.after, p.title)
			} satisfies Project;
		})
		.filter((p): p is NonNullable<typeof p> => p !== null);

	// Website text: merge the section objects of every page document.
	const text: TextOverrides = {};
	const images = { ...seed.images };
	for (const page of raw.pages ?? []) {
		const def = TEXT_PAGES.find((p) => p.id === page._type);
		if (!def) continue;
		for (const section of def.sections) if (page[section]) text[section] = page[section];
		for (const { name } of def.images) {
			const pic = toPicture(page[name] ?? null, seed.images[name].alt);
			if (pic) images[name] = pic;
		}
	}

	const finalProjects = projects.length ? projects : seed.projects;
	const pair = finalProjects.find((p) => p.before && p.after);

	return {
		settings: { ...seed.settings, ...stripNull(raw.settings ?? {}) },
		services: services.length ? services : seed.services,
		projects: finalProjects,
		testimonials: raw.testimonials?.length ? raw.testimonials : seed.testimonials,
		clients: raw.clients?.length ? raw.clients : seed.clients,
		transformation: pair ? { before: pair.before!, after: pair.after!, title: pair.title } : seed.transformation,
		images,
		text: Object.keys(text).length ? text : null
	};
}

function stripNull<T extends object>(obj: T): Partial<T> {
	return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== null && v !== undefined && v !== '')) as Partial<T>;
}

// ---------------------------------------------------------------------------
// Public API (with a short in-memory cache so every request doesn't hit Sanity)
// ---------------------------------------------------------------------------

let cache: { at: number; data: SiteContent } | null = null;
const TTL = dev ? 5_000 : 60_000;

export async function getContent(): Promise<SiteContent> {
	const sanity = getSanityClient();
	if (!sanity) return seedContent;
	if (cache && Date.now() - cache.at < TTL) return cache.data;
	try {
		const raw = await sanity.fetch<RawContent>(QUERY, { pageTypes: PAGE_TYPES });
		const data = mapContent(raw);
		cache = { at: Date.now(), data };
		return data;
	} catch (error) {
		console.error('[content] Sanity fetch failed, serving seed content.', error);
		return cache?.data ?? seedContent;
	}
}

export function isSanityConfigured(): boolean {
	return Boolean(PUBLIC_SANITY_PROJECT_ID);
}
