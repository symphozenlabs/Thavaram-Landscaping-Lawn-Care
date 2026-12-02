import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
	api: {
		projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
		dataset: process.env.SANITY_STUDIO_DATASET || 'production'
	},
	studioHost: 'thavaram',
	deployment: {
		appId: 'tf0mdsr6njpd14jkh1jf7vr5'
	}
});
