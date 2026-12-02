import { redirect } from '@sveltejs/kit';
import { SANITY_STUDIO_URL } from '$app/env/private';
import type { RequestHandler } from './$types';

/**
 * /studio (and any deeper path) sends editors to the Sanity-hosted Studio,
 * keeping the rest of the path so deep links into documents still work.
 */
export const GET: RequestHandler = ({ params, url }) => {
	const rest = params.path ? `/${params.path}` : '/';
	// Allow only the configured Studio origin as an external target.
	redirect(307, `${SANITY_STUDIO_URL}${rest}${url.search}`, { external: [new URL(SANITY_STUDIO_URL).origin] });
};
