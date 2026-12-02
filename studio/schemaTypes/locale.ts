/**
 * Bilingual field types. Every translatable field stores { en, ta }; the website
 * falls back to English when Tamil is empty, so English is the required one.
 */
import { defineField, defineType } from 'sanity';

const languages = [
	{ id: 'en', title: 'English', required: true },
	{ id: 'ta', title: 'தமிழ் (Tamil)', required: false }
];

export const localeString = defineType({
	name: 'localeString',
	title: 'Text (English / Tamil)',
	type: 'object',
	options: { columns: 2 },
	fields: languages.map((lang) =>
		defineField({
			name: lang.id,
			title: lang.title,
			type: 'string',
			validation: (rule) => (lang.required ? rule.required() : rule)
		})
	)
});

export const localeText = defineType({
	name: 'localeText',
	title: 'Paragraph (English / Tamil)',
	type: 'object',
	fields: languages.map((lang) =>
		defineField({
			name: lang.id,
			title: lang.title,
			type: 'text',
			rows: 4,
			validation: (rule) => (lang.required ? rule.required() : rule)
		})
	)
});

export const localeStringArray = defineType({
	name: 'localeStringArray',
	title: 'List (English / Tamil)',
	type: 'object',
	description: 'Keep both lists in the same order so items line up.',
	fields: languages.map((lang) =>
		defineField({
			name: lang.id,
			title: lang.title,
			type: 'array',
			of: [{ type: 'string' }]
		})
	)
});

/** Image with hotspot + bilingual alt text. */
export const localeImage = defineType({
	name: 'localeImage',
	title: 'Image',
	type: 'image',
	options: { hotspot: true },
	fields: [
		defineField({
			name: 'alt',
			title: 'Alt text',
			description: 'Describe the photo for people who cannot see it (and for Google).',
			type: 'localeString'
		})
	]
});
