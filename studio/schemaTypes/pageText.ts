/**
 * Website text documents (Home page, Studio page, …), one singleton per page.
 *
 * The fields are generated from the website's English dictionary
 * (web/src/lib/i18n/en.ts), so every heading, paragraph and button label on the
 * site has an English + Tamil field here. Empty fields fall back to the
 * built-in text. Which section lives in which document: web/src/lib/content/text-pages.ts.
 */
import { DocumentTextIcon } from '@sanity/icons/DocumentText';
import { defineArrayMember, defineField, defineType, type FieldDefinition } from 'sanity';
import { en } from '../../web/src/lib/i18n/en.ts';
import { SECTION_TITLES, TEXT_PAGES, textFieldType } from '../../web/src/lib/content/text-pages.ts';

const TITLES: Record<string, string> = {
	cta: 'Button',
	sub: 'Text below',
	lede: 'Intro',
	frameCaption: 'Photo caption',
	barLeft: 'Bottom bar (left)',
	barRight: 'Bottom bar (right)',
	subMuted: 'Second line (muted)',
	metaTitle: 'Browser tab title',
	homeTitle: 'Home page Google title',
	titleSuffix: 'Title suffix (after " | " on every page)'
};

function titleOf(key: string) {
	if (TITLES[key]) return TITLES[key];
	const words = key.replace(/([A-Z])/g, ' $1').toLowerCase();
	return words.charAt(0).toUpperCase() + words.slice(1);
}

function hintOf(sample: string) {
	const hints: string[] = [];
	if (sample.includes('*')) hints.push('Wrap words in *asterisks* for the gold italic accent.');
	if (/\{\w+\}/.test(sample)) hints.push('Keep the {placeholders} exactly as they are.');
	return hints.join(' ') || undefined;
}

function textField(name: string, value: unknown, title = titleOf(name)): FieldDefinition {
	if (typeof value === 'string') {
		return defineField({ name, title, type: textFieldType(value), description: hintOf(value) });
	}
	if (Array.isArray(value)) {
		if (typeof value[0] === 'string') {
			return defineField({ name, title, type: 'localeStringArray', description: hintOf(value.join(' ')) });
		}
		const sample = value[0] as Record<string, unknown>;
		const keys = Object.keys(sample);
		return defineField({
			name,
			title,
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: `${name}Item`,
					title: titleOf(name),
					fields: keys.map((k) => textField(k, sample[k])),
					preview: { select: keys[1] ? { title: `${keys[0]}.en`, subtitle: `${keys[1]}.en` } : { title: `${keys[0]}.en` } }
				})
			]
		});
	}
	if (value && typeof value === 'object') {
		return defineField({
			name,
			title,
			type: 'object',
			options: { collapsible: false },
			fields: Object.entries(value).map(([k, v]) => textField(k, v))
		});
	}
	throw new Error(`Unsupported website text value at "${name}"`);
}

export const pageTextTypes = TEXT_PAGES.map((page) =>
	defineType({
		name: page.id,
		title: page.title,
		type: 'document',
		icon: DocumentTextIcon,
		groups: [
			...page.sections.map((section, i) => ({ name: section, title: SECTION_TITLES[section], default: i === 0 })),
			...(page.images.length ? [{ name: 'photos', title: 'Photos' }] : [])
		],
		fields: [
			...page.sections.map((section) => ({ ...textField(section, en[section], SECTION_TITLES[section]), group: section })),
			...page.images.map((img) => defineField({ name: img.name, title: img.title, type: 'localeImage', group: 'photos' }))
		],
		preview: { prepare: () => ({ title: page.title }) }
	})
);

export const PAGE_TEXT_IDS = TEXT_PAGES.map((p) => ({ id: p.id, title: p.title }));
