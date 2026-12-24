import type { TextOverrides } from '#lib/i18n/index.ts';
import type { PageImage } from './text-pages.ts';
import type { Localized } from '#lib/i18n/index.ts';

export type Picture = {
	src: string;
	srcset?: string;
	width: number;
	height: number;
	alt: Localized;
	/** CSS object-position hint, e.g. "50% 30%". Sanity hotspot maps here. */
	position?: string;
};

export type LocalizedList = { en: string[]; ta?: string[] | null };

export type Service = {
	slug: string;
	order: number;
	title: Localized;
	subtitle: Localized;
	summary: Localized;
	body: Localized;
	features: LocalizedList;
	image: Picture;
};

export type ProjectCategory = 'residential' | 'commercial' | 'institutional' | 'concept';

export type Project = {
	slug: string;
	title: Localized;
	location: Localized;
	category: ProjectCategory;
	summary: Localized;
	scope: LocalizedList;
	cover: Picture;
	gallery: Picture[];
	before?: Picture;
	after?: Picture;
	featured: boolean;
	order: number;
};

export type Testimonial = {
	quote: Localized;
	name: string;
	role: Localized;
};

export type Client = {
	name: string;
	note?: Localized;
};

export type SiteSettings = {
	phone: string;
	phoneDisplay: string;
	whatsapp: string;
	email: string;
	address: Localized;
	mapsUrl: string;
	instagram: string;
	instagramHandle: string;
	googleReviews: string;
	googleRating: number;
};

export type SiteContent = {
	settings: SiteSettings;
	services: Service[];
	projects: Project[];
	testimonials: Testimonial[];
	clients: Client[];
	/** Featured before/after pair for the home page. */
	transformation?: { before: Picture; after: Picture; title?: Localized };
	/** Page photos editable in Sanity (hero arch, studio photos). */
	images: Record<PageImage, Picture>;
	/** Website text from the Sanity page documents (see text-pages.ts). */
	text?: TextOverrides | null;
};

/** Live Google reviews (Places API), see src/lib/server/reviews.ts. */
export type GoogleReview = {
	author: string;
	authorUrl?: string;
	photo?: string;
	rating: number;
	text: string;
	/** Localised relative time from Google, e.g. "2 months ago". */
	when: string;
	publishTime?: string;
	url?: string;
};

export type GoogleReviews = {
	rating: number;
	count: number;
	mapsUrl?: string;
	writeReviewUrl: string;
	reviews: GoogleReview[];
};
