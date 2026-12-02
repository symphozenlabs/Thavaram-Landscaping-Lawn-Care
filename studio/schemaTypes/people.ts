import { CaseIcon } from '@sanity/icons/Case';
import { CommentIcon } from '@sanity/icons/Comment';
import { EnvelopeIcon } from '@sanity/icons/Envelope';
import { defineField, defineType } from 'sanity';

export const testimonial = defineType({
	name: 'testimonial',
	title: 'Testimonial',
	type: 'document',
	icon: CommentIcon,
	description: 'Only add real client quotes, with their permission.',
	fields: [
		defineField({ name: 'quote', type: 'localeText', validation: (r) => r.required() }),
		defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
		defineField({ name: 'role', title: 'Role / place', type: 'localeString', description: 'e.g. "Villa owner, Salem"' }),
		defineField({ name: 'order', type: 'number', initialValue: 10 })
	],
	preview: { select: { title: 'name', subtitle: 'quote.en' } }
});

export const client = defineType({
	name: 'client',
	title: 'Client',
	type: 'document',
	icon: CaseIcon,
	fields: [
		defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
		defineField({ name: 'note', type: 'localeString', description: 'Optional, e.g. "Corporate landscaping support"' }),
		defineField({ name: 'order', type: 'number', initialValue: 10 })
	],
	preview: { select: { title: 'name', subtitle: 'note.en' } }
});

/** Created by the website contact form (needs SANITY_API_TOKEN on the site). */
export const enquiry = defineType({
	name: 'enquiry',
	title: 'Enquiry',
	type: 'document',
	icon: EnvelopeIcon,
	fields: [
		defineField({
			name: 'status',
			type: 'string',
			options: {
				list: [
					{ title: 'New', value: 'new' },
					{ title: 'Contacted', value: 'contacted' },
					{ title: 'Site visit booked', value: 'visit' },
					{ title: 'Won', value: 'won' },
					{ title: 'Closed', value: 'closed' }
				],
				layout: 'radio',
				direction: 'horizontal'
			},
			initialValue: 'new'
		}),
		defineField({ name: 'name', type: 'string', readOnly: true }),
		defineField({ name: 'phone', type: 'string', readOnly: true }),
		defineField({ name: 'email', type: 'string', readOnly: true }),
		defineField({ name: 'type', title: 'Project type', type: 'string', readOnly: true }),
		defineField({ name: 'location', title: 'Site location', type: 'string', readOnly: true }),
		defineField({ name: 'message', type: 'text', readOnly: true }),
		defineField({ name: 'language', type: 'string', readOnly: true }),
		defineField({ name: 'source', type: 'string', readOnly: true }),
		defineField({ name: 'submittedAt', type: 'datetime', readOnly: true }),
		defineField({ name: 'notes', title: 'Internal notes', type: 'text' })
	],
	orderings: [{ title: 'Newest first', name: 'submittedAt', by: [{ field: 'submittedAt', direction: 'desc' }] }],
	preview: {
		select: { title: 'name', phone: 'phone', status: 'status', date: 'submittedAt' },
		prepare: ({ title, phone, status, date }) => ({
			title: title || 'Enquiry',
			subtitle: [status?.toUpperCase(), phone, date ? new Date(date).toLocaleDateString('en-IN') : ''].filter(Boolean).join(' · ')
		})
	}
});
