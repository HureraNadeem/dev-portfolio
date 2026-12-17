import type { Metadata } from 'next';
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, localePath, type Locale } from '@/config/i18n';
import { SITE_URL } from '@/config/site';
import { EDITION } from '@/editions';

/**
 * hreflang is the part of multilingual SEO that most often ships broken, and it
 * fails silently: a cluster with one bad or missing return link is discarded by
 * Google wholesale, so you pay the maintenance cost and get none of the benefit.
 *
 * Building it in one place from `LOCALES` makes the three rules structural
 * rather than something to remember:
 *
 *   1. Reciprocal — every locale lists every other locale, so whichever version
 *      a crawler reaches first, it finds links back to all the rest.
 *   2. Self-referencing — a page's own locale is included in its own cluster.
 *   3. `x-default` — points at the default locale, for readers whose language
 *      none of the versions match.
 */
export function localeAlternates(path: string) {
  const languages: Record<string, string> = {};

  for (const locale of LOCALES) {
    languages[LOCALE_META[locale].htmlLang] = `${SITE_URL}${localePath(locale, path)}`;
  }
  languages['x-default'] = `${SITE_URL}${localePath(DEFAULT_LOCALE, path)}`;

  return languages;
}

/** A page's absolute URL on this deployment, in its own locale — never the English one. */
export function pageUrl(locale: Locale, path: string) {
  return `${SITE_URL}${localePath(locale, path)}`;
}

/**
 * Only the listed build — the primary edition at the main domain — is meant to
 * be found. A search for the name should lead to one site rather than several
 * near-copies under different job titles, so every unlisted build asks to be
 * left out of results entirely.
 */
export const ROBOTS: Metadata['robots'] = EDITION.listed
  ? {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    }
  : { index: false, follow: false, googleBot: { index: false, follow: false } };

/**
 * Canonical and hreflang. An unlisted build declares neither: pointing its
 * canonical at the main domain would claim two different pages are the same
 * one, and alongside `noindex` the two signals contradict each other. With
 * `noindex` alone there is only one thing to conclude.
 */
export function alternatesFor(locale: Locale, path: string): Metadata['alternates'] {
  if (!EDITION.listed) return undefined;
  return { canonical: pageUrl(locale, path), languages: localeAlternates(path) };
}

type PageMetaInput = {
  locale: Locale;
  path: string;
  title: string;
  description: string;
};

export function buildMetadata({ locale, path, title, description }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      title,
      description,
      url: pageUrl(locale, path),
      locale: LOCALE_META[locale].ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => LOCALE_META[l].ogLocale),
    },
  };
}
