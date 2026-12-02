import { ImagesIcon } from '@sanity/icons/Images';
import { defineArrayMember, defineField, defineType } from 'sanity';

export const PROJECT_CATEGORIES = [
	{ title: 'Residences', value: 'residential' },
	{ title: 'Corporate & industrial', value: 'commercial' },
	{ title: 'Institutions', value: 'institutional' },
	{ title: '3D concepts', value: 'concept' }
];

export const project = defineType({
	name: 'project',
	title: 'Project',
	type: 'document',
	icon: ImagesIcon,
	groups: [
		{ name: 'content', title: 'Content', default: true },
		{ name: 'media', title: 'Photos' },
		{ name: 'listing', title: 'Listing' }
	],
	fields: [
		defineField({ name: 'title', type: 'localeString', group: 'content', validation: (r) => r.required() }),
		defineField({ name: 'slug', type: 'slug', group: 'content', options: { source: 'title.en', maxLength: 80 }, validation: (r) => r.required() }),
		defineField({ name: 'location', type: 'localeString', group: 'content' }),
		defineField({
			name: 'category',
			type: 'string',
			group: 'content',
			options: { list: PROJECT_CATEGORIES, layout: 'radio' },
			initialValue: 'residential',
			validation: (r) => r.required()
		}),
		defineField({ name: 'summary', type: 'localeText', group: 'content' }),
		defineField({ name: 'scope', title: 'Scope of work', type: 'localeStringArray', group: 'content' }),
		defineField({ name: 'cover', title: 'Cover photo', type: 'localeImage', group: 'media', validation: (r) => r.required() }),
		defineField({ name: 'gallery', type: 'array', group: 'media', of: [defineArrayMember({ type: 'localeImage' })], options: { layout: 'grid' } }),
		defineField({
			name: 'before',
			title: 'Before photo',
			type: 'localeImage',
			group: 'media',
			description: 'Add both before and after to show the comparison slider.'
		}),
		defineField({ name: 'after', title: 'After photo', type: 'localeImage', group: 'media' }),
		defineField({ name: 'featured', title: 'Show on home page', type: 'boolean', group: 'listing', initialValue: false }),
		defineField({ name: 'order', type: 'number', group: 'listing', description: 'Lower numbers appear first.', initialValue: 10 })
	],
	orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
	preview: {
		select: { title: 'title.en', category: 'category', media: 'cover', featured: 'featured' },
		prepare: ({ title, category, media, featured }) => ({
			title,
			subtitle: `${PROJECT_CATEGORIES.find((c) => c.value === category)?.title ?? ''}${featured ? ' · on home page' : ''}`,
			media
		})
	}
});
