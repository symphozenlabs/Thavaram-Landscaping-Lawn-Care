/**
 * Which website text lives in which Sanity document.
 *
 * Shared by the website (to read the text) and the Studio (to build the
 * editing forms), so the two can never drift apart. The fields themselves are
 * generated from the English dictionary in ../i18n/en.ts: every string there
 * becomes an English + Tamil field in the Studio.
 */
import { en } from '../i18n/en.ts';

export type TextSection = Exclude<keyof typeof en, 'a11y' | 'lang'>;
export type PageImage = 'heroImage' | 'studioWall' | 'studioDoorTa' | 'studioDoorEn';

export type TextPage = {
	/** Sanity document type and id (singleton). */
	id: string;
	title: string;
	sections: TextSection[];
	images: { name: PageImage; title: string }[];
};

export const TEXT_PAGES: TextPage[] = [
	{
		id: 'homePage',
		title: 'Home page',
		sections: ['hero', 'manifesto', 'beforeAfter', 'process', 'trust', 'instagram', 'contactBand'],
		images: [{ name: 'heroImage', title: 'Hero photo (arch at the top of the home page)' }]
	},
	{
		id: 'aboutPage',
		title: 'Studio (About) page',
		sections: ['about'],
		images: [
			{ name: 'studioWall', title: 'Studio photo (large)' },
			{ name: 'studioDoorTa', title: 'Studio photo (small, left)' },
			{ name: 'studioDoorEn', title: 'Studio photo (small, right)' }
		]
	},
	{ id: 'servicesPage', title: 'Services page', sections: ['services'], images: [] },
	{ id: 'projectsPage', title: 'Projects page', sections: ['projects'], images: [] },
	{ id: 'contactPage', title: 'Contact page', sections: ['contact'], images: [] },
	{ id: 'siteText', title: 'Menu, footer & SEO', sections: ['nav', 'common', 'footer', 'meta', 'notFound'], images: [] }
];

export const SECTION_TITLES: Record<TextSection, string> = {
	hero: 'Hero (top of the page)',
	manifesto: 'Our way (kolam statement)',
	beforeAfter: 'Before & after slider',
	process: 'How we work (steps)',
	trust: 'Trusted by, stats & reviews',
	instagram: 'Instagram band',
	contactBand: 'Start a project band (shown on most pages)',
	about: 'Studio page text',
	services: 'Services text (page + home section)',
	projects: 'Projects text (page + home section)',
	contact: 'Contact page & form',
	nav: 'Menu',
	common: 'Buttons & small labels',
	footer: 'Footer',
	meta: 'SEO (Google title & description)',
	notFound: 'Page not found (404)'
};

/** Long strings get a multi-line box in the Studio. */
export function textFieldType(sample: string): 'localeString' | 'localeText' {
	return sample.length > 70 ? 'localeText' : 'localeString';
}
