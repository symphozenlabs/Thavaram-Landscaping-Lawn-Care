import { redirect } from '@sveltejs/kit';
import { SANITY_STUDIO_URL } from '$app/env/private';

/**
 * Send editors to the Sanity-hosted Studio, keeping any deeper path and query
 * so links into specific documents still work.
 */
export function redirectToStudio(path: string | undefined, url: URL): never {
	const rest = path ? `/${path}` : '/';
	// Allow only the configured Studio origin as an external target.
	redirect(307, `${SANITY_STUDIO_URL}${rest}${url.search}`, { external: [new URL(SANITY_STUDIO_URL).origin] });
}
