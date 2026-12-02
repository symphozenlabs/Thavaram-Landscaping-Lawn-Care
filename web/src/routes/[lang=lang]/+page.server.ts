import { getGoogleReviews } from '#lib/server/reviews.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	return { googleReviews: await getGoogleReviews(params.lang) };
};
