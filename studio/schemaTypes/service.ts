import { SparklesIcon } from '@sanity/icons/Sparkles';
import { defineField, defineType } from 'sanity';

export const service = defineType({
	name: 'service',
	title: 'Service',
	type: 'document',
	icon: SparklesIcon,
	fields: [
		defineField({ name: 'title', type: 'localeString', validation: (r) => r.required() }),
		defineField({ name: 'slug', type: 'slug', options: { source: 'title.en', maxLength: 64 }, validation: (r) => r.required() }),
		defineField({ name: 'order', type: 'number', description: 'Lower numbers appear first.', initialValue: 10 }),
		defineField({ name: 'subtitle', title: 'Short line', type: 'localeString', description: 'e.g. "Hardscape & softscape"' }),
		defineField({ name: 'summary', type: 'localeText', description: 'One or two sentences for lists and search results.' }),
		defineField({ name: 'body', title: 'Approach', type: 'localeText' }),
		defineField({ name: 'features', title: 'What is included', type: 'localeStringArray' }),
		defineField({ name: 'image', type: 'localeImage', validation: (r) => r.required() })
	],
	orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
	preview: { select: { title: 'title.en', subtitle: 'title.ta', media: 'image' } }
});
