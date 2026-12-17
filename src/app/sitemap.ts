import type { MetadataRoute } from 'next';
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, localePath } from '@/config/i18n';
import { ROUTES, SITE_URL } from '@/config/site';
import { EDITION } from '@/editions';

export const dynamic = 'force-static';

/**
 * Every page in every locale, each entry declaring its siblings.
 *
 * The `alternates.languages` block mirrors the hreflang tags in the page head.
 * Stating it in both places is deliberate: Google accepts either, and a sitemap
 * is the more robust channel of the two because it cannot be broken by a
 * caching layer or a partial render.
 *
 * An unlisted build lists nothing (see `ROBOTS` in `lib/seo.ts`): a sitemap
 * would be an invitation to crawl what it asks to be left out of.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!EDITION.listed) return [];

  const languages = (path: string) =>
    Object.fromEntries([
      ...LOCALES.map((l) => [LOCALE_META[l].htmlLang, `${SITE_URL}${localePath(l, path)}`]),
      ['x-default', `${SITE_URL}${localePath(DEFAULT_LOCALE, path)}`],
    ]);

  return LOCALES.flatMap((locale) =>
    ROUTES.map(({ href }) => ({
      url: `${SITE_URL}${localePath(locale, href)}`,
      changeFrequency: 'monthly' as const,
      priority: href === '/' ? 1 : 0.8,
      alternates: { languages: languages(href) },
    })),
  );
}
