import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (value: string | undefined) => (value && value.trim() ? value.trim() : undefined);

export const variables = defineEnvVars({
	PUBLIC_SANITY_PROJECT_ID: {
		public: true,
		schema: optional,
		description:
			'Sanity project id. When unset, the site renders the bundled bilingual seed content in src/lib/content/seed.ts.'
	},
	PUBLIC_SANITY_DATASET: {
		public: true,
		schema: (value) => optional(value) ?? 'production',
		description: 'Sanity dataset name (defaults to "production").'
	},
	SANITY_API_TOKEN: {
		schema: optional,
		description:
			'Optional server-only Sanity token with write access. When set, contact-form enquiries are saved as "enquiry" documents.'
	},
	SANITY_STUDIO_URL: {
		schema: (value) => (optional(value) ?? 'https://thavaram.sanity.studio').replace(/\/$/, ''),
		description: 'Where /studio redirects editors (the Sanity-hosted Studio).'
	},
	PUBLIC_SITE_URL: {
		public: true,
		schema: (value) => (optional(value) ?? 'https://thaavaram.co.in').replace(/\/$/, ''),
		description: 'Canonical origin used for hreflang, canonical URLs, sitemap and JSON-LD.'
	}
});
