// See https://svelte.dev/docs/kit/types#app.d.ts
import type { Locale } from '#lib/i18n/index.ts';

declare global {
	namespace App {
		interface Locals {
			lang: Locale;
		}
		interface PageState {
			lightbox?: number;
		}
	}
}

export {};
