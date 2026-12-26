export const locales = ['es', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';

export function isLocale(value: string | undefined): value is Locale {
  return value === 'es' || value === 'en';
}

export function otherLocale(lang: Locale): Locale {
  return lang === 'es' ? 'en' : 'es';
}

/**
 * Prefixes an internal path with the given locale, replacing any existing
 * locale prefix. External URLs and bare fragments are returned unchanged.
 */
export function localizePath(path: string, lang: Locale): string {
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('#')) return path;

  const bare = path.replace(/^\/(?:es|en)(?=\/|$|[?#])/, '') || '/';
  const normalized = bare.startsWith('/') ? bare : `/${bare}`;

  return `/${lang}${normalized === '/' ? '/' : normalized}`;
}

/** Returns the equivalent path in the other locale. */
export function alternateLocalePath(pathname: string, lang: Locale): string {
  return localizePath(pathname, otherLocale(lang));
}

export function pathLocale(pathname: string): Locale | undefined {
  const match = pathname.match(/^\/(es|en)(?=\/|$|[?#])/);
  return isLocale(match?.[1]) ? match[1] : undefined;
}
