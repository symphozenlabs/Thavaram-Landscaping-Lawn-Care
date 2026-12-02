import { CogIcon } from '@sanity/icons/Cog';
import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
	name: 'siteSettings',
	title: 'Site settings',
	type: 'document',
	icon: CogIcon,
	fields: [
		defineField({ name: 'phone', title: 'Phone (international format)', type: 'string', description: 'e.g. +919787325220', validation: (r) => r.required() }),
		defineField({ name: 'phoneDisplay', title: 'Phone (as displayed)', type: 'string', description: 'e.g. +91 97873 25220' }),
		defineField({ name: 'whatsapp', title: 'WhatsApp number', type: 'string', description: 'Digits only with country code, e.g. 919787325220' }),
		defineField({ name: 'email', type: 'string', validation: (r) => r.email() }),
		defineField({ name: 'address', type: 'localeString' }),
		defineField({ name: 'mapsUrl', title: 'Google Maps link', type: 'url' }),
		defineField({ name: 'instagram', title: 'Instagram URL', type: 'url' }),
		defineField({ name: 'instagramHandle', type: 'string', description: 'e.g. @thaavaramsalem' }),
		defineField({ name: 'googleReviews', title: 'Google reviews link', type: 'url' }),
		defineField({ name: 'googleRating', type: 'number', validation: (r) => r.min(0).max(5) })
	],
	preview: { prepare: () => ({ title: 'Site settings' }) }
});
