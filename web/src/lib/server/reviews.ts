/**
 * Live Google reviews via the Places API (New) Place Details endpoint.
 * Runs on the server only, so the API key is never sent to the browser.
 * Returns null when not configured or when Google is unreachable, and the
 * page then falls back to the static Google reviews card.
 */
import { GOOGLE_PLACES_API_KEY, GOOGLE_PLACE_ID } from '$app/env/private';
import type { Locale } from '#lib/i18n/index.ts';
import type { GoogleReview, GoogleReviews } from '#lib/content/types.ts';

export type { GoogleReview, GoogleReviews };

type ApiReview = {
	rating?: number;
	relativePublishTimeDescription?: string;
	publishTime?: string;
	googleMapsUri?: string;
	text?: { text?: string };
	originalText?: { text?: string };
	authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
};
type ApiPlace = { rating?: number; userRatingCount?: number; googleMapsUri?: string; reviews?: ApiReview[] };

const FIELDS = 'rating,userRatingCount,googleMapsUri,reviews';
// Keep calls (and cost) low; reviews change slowly.
const TTL = 60 * 60 * 1000;
const cache = new Map<Locale, { at: number; data: GoogleReviews }>();

export function isGoogleReviewsConfigured() {
	return Boolean(GOOGLE_PLACES_API_KEY && GOOGLE_PLACE_ID);
}

export async function getGoogleReviews(lang: Locale): Promise<GoogleReviews | null> {
	if (!GOOGLE_PLACES_API_KEY || !GOOGLE_PLACE_ID) return null;
	const hit = cache.get(lang);
	if (hit && Date.now() - hit.at < TTL) return hit.data;

	try {
		const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(GOOGLE_PLACE_ID)}?languageCode=${lang}`;
		const res = await fetch(url, {
			headers: { 'X-Goog-Api-Key': GOOGLE_PLACES_API_KEY, 'X-Goog-FieldMask': FIELDS },
			signal: AbortSignal.timeout(3500)
		});
		if (!res.ok) throw new Error(`Places API ${res.status}: ${(await res.text()).slice(0, 300)}`);
		const place = (await res.json()) as ApiPlace;

		const reviews: GoogleReview[] = (place.reviews ?? [])
			.map((r) => ({
				author: r.authorAttribution?.displayName ?? 'Google user',
				authorUrl: r.authorAttribution?.uri,
				photo: r.authorAttribution?.photoUri,
				rating: r.rating ?? 0,
				// Show the review as the customer wrote it.
				text: (r.originalText?.text ?? r.text?.text ?? '').trim(),
				when: r.relativePublishTimeDescription ?? '',
				publishTime: r.publishTime,
				url: r.googleMapsUri
			}))
			.filter((r) => r.text)
			// Highest rated first, newest first within the same rating.
			.sort((a, b) => b.rating - a.rating || (b.publishTime ?? '').localeCompare(a.publishTime ?? ''))
			.slice(0, 5);

		const data: GoogleReviews = {
			rating: place.rating ?? 0,
			count: place.userRatingCount ?? 0,
			mapsUrl: place.googleMapsUri,
			writeReviewUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(GOOGLE_PLACE_ID)}`,
			reviews
		};
		cache.set(lang, { at: Date.now(), data });
		return data;
	} catch (error) {
		console.error('[reviews] Google Places request failed', error);
		return hit?.data ?? null;
	}
}
