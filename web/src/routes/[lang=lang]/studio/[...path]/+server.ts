import { redirectToStudio } from '#lib/server/studio.ts';
import type { RequestHandler } from './$types';

/** /en/studio and /ta/studio (people often add the language) → the hosted Studio. */
export const GET: RequestHandler = ({ params, url }) => redirectToStudio(params.path, url);
