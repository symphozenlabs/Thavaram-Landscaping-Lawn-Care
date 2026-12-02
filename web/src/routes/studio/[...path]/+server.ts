import { redirectToStudio } from '#lib/server/studio.ts';
import type { RequestHandler } from './$types';

/** /studio and anything below it → the Sanity-hosted Studio. */
export const GET: RequestHandler = ({ params, url }) => redirectToStudio(params.path, url);
