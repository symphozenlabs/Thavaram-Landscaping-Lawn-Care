import { getContext, setContext } from 'svelte';
import { en, type Dict } from './en.ts';
import { ta } from './ta.ts';

export const locales = ['en', 'ta'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** BCP-47 tags used for hreflang, og:locale and Intl formatting. */
export const localeTags: Record<Locale, string> = { en: 'en-IN', ta: 'ta-IN' };

export const dictionaries: Record<Locale, Dict> = { en, ta };

export function isLocale(value: unknown): value is Locale {
	return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

export function otherLocale(lang: Locale): Locale {
	return lang === 'en' ? 'ta' : 'en';
}

/**
 * A field-level localised value, as stored in Sanity (`localeString` /
 * `localeText`) and in the seed content. Tamil falls back to English so a
 * half-translated CMS entry never renders blank.
 */
export type Localized = { en: string; ta?: string | null };

export function l(value: Localized | null | undefined, lang: Locale): string {
	if (!value) return '';
	if (lang === 'ta' && value.ta && value.ta.trim()) return value.ta;
	return value.en ?? '';
}

export function lList(value: { en?: string[] | null; ta?: string[] | null } | null | undefined, lang: Locale): string[] {
	if (!value) return [];
	if (lang === 'ta' && value.ta?.length) return value.ta;
	return value.en ?? [];
}

/** Prefix an app path ("/projects") with the locale ("/ta/projects"). */
export function localizePath(path: string, lang: Locale): string {
	const clean = path.startsWith('/') ? path : `/${path}`;
	return clean === '/' ? `/${lang}` : `/${lang}${clean}`;
}

/** Strip the locale segment from a pathname: "/ta/projects/x" -> "/projects/x". */
export function delocalizePath(pathname: string): string {
	const parts = pathname.split('/');
	if (isLocale(parts[1])) parts.splice(1, 1);
	const out = parts.join('/') || '/';
	return out;
}

/** The same page in the other language. */
export function switchLocalePath(pathname: string, to: Locale): string {
	return localizePath(delocalizePath(pathname), to);
}

/** Split "in one *unbroken*" into [{text:'in one '}, {text:'unbroken', em:true}]. */
export type Segment = { text: string; em: boolean };
export function parseEmphasis(input: string): Segment[] {
	const out: Segment[] = [];
	const re = /\*([^*]+)\*/g;
	let last = 0;
	let m: RegExpExecArray | null;
	while ((m = re.exec(input))) {
		if (m.index > last) out.push({ text: input.slice(last, m.index), em: false });
		out.push({ text: m[1], em: true });
		last = m.index + m[0].length;
	}
	if (last < input.length) out.push({ text: input.slice(last), em: false });
	return out;
}

export function stripEmphasis(input: string): string {
	return input.replace(/\*/g, '');
}

/** Pick the best locale from an Accept-Language header. */
export function negotiateLocale(header: string | null): Locale {
	if (!header) return defaultLocale;
	const ranked = header
		.split(',')
		.map((part) => {
			const [tag, q] = part.trim().split(';q=');
			return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
		})
		.sort((a, b) => b.q - a.q);
	for (const { tag } of ranked) {
		const base = tag.split('-')[0];
		if (isLocale(base)) return base;
	}
	return defaultLocale;
}

// ---------------------------------------------------------------------------
// Website text from Sanity. Editors can change any dictionary string in the
// Studio; empty fields fall back to the built-in text for that language (so a
// missing Tamil translation shows the built-in Tamil, not English).
// ---------------------------------------------------------------------------

/** Raw section objects from the Sanity text documents, keyed by section. */
export type TextOverrides = Record<string, unknown>;

type LocaleLeaf = { en?: unknown; ta?: unknown } | null | undefined;

function pickString(leaf: LocaleLeaf, lang: Locale, fallback: string | undefined): string {
	const own = leaf?.[lang];
	if (typeof own === 'string' && own.trim()) return own;
	if (fallback !== undefined) return fallback;
	return typeof leaf?.en === 'string' ? leaf.en : '';
}

function mergeText(def: unknown, ovr: unknown, lang: Locale): unknown {
	if (typeof def === 'string') return pickString(ovr as LocaleLeaf, lang, def);
	if (Array.isArray(def)) {
		if (def.length && typeof def[0] === 'string') {
			const own = (ovr as { [k: string]: unknown } | null)?.[lang];
			const list = Array.isArray(own) ? own.filter((x): x is string => typeof x === 'string' && !!x.trim()) : [];
			return list.length ? list : def;
		}
		if (!Array.isArray(ovr) || !ovr.length) return def;
		const template = def[0] as Record<string, unknown>;
		return ovr.map((item, i) => {
			const base = (def[i] as Record<string, unknown> | undefined) ?? null;
			const row = item as Record<string, LocaleLeaf>;
			return Object.fromEntries(
				Object.keys(template).map((k) => [k, pickString(row?.[k], lang, base ? (base[k] as string) : undefined)])
			);
		});
	}
	if (def && typeof def === 'object') {
		const o = (ovr ?? {}) as Record<string, unknown>;
		return Object.fromEntries(Object.entries(def).map(([k, v]) => [k, mergeText(v, o[k], lang)]));
	}
	return def;
}

const textCache = new WeakMap<TextOverrides, Partial<Record<Locale, Dict>>>();

/** The dictionary for `lang` with the Sanity text applied. */
export function applyText(lang: Locale, text: TextOverrides | null | undefined): Dict {
	const dict = dictionaries[lang];
	if (!text) return dict;
	let byLang = textCache.get(text);
	if (!byLang) textCache.set(text, (byLang = {}));
	return (byLang[lang] ??= mergeText(dict, text, lang) as Dict);
}

// ---------------------------------------------------------------------------
// Component context: the [lang] layout provides reactive getters so every
// component can read `i18n.t.nav.home` and `i18n.lang` without prop drilling,
// and switching language on client-side navigation updates everything.
// ---------------------------------------------------------------------------

export type I18n = {
	readonly lang: Locale;
	readonly t: Dict;
	/** Localise an app path for the current language. */
	href: (path: string) => string;
	/** Read a localised CMS field in the current language. */
	l: (value: Localized | null | undefined) => string;
	/** Read a localised CMS string list, falling back to English. */
	ll: (value: { en?: string[] | null; ta?: string[] | null } | null | undefined) => string[];
};

const KEY = Symbol('i18n');

export function setI18n(getLang: () => Locale, getText?: () => TextOverrides | null | undefined): I18n {
	const api: I18n = {
		get lang() {
			return getLang();
		},
		get t() {
			return applyText(getLang(), getText?.());
		},
		href: (path) => localizePath(path, getLang()),
		l: (value) => l(value, getLang()),
		ll: (value) => lList(value, getLang())
	};
	setContext(KEY, api);
	return api;
}

export function getI18n(): I18n {
	const ctx = getContext<I18n | undefined>(KEY);
	if (!ctx) throw new Error('i18n context missing: component rendered outside [lang] layout');
	return ctx;
}

export type { Dict };
