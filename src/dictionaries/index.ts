import type { Locale } from '@/config/i18n';
import { withEditionCopy } from '@/editions';
import type { Dictionary } from './types';

import ar from './ar';
import en from './en';
import es from './es';
import fr from './fr';

/**
 * Static import rather than `import()` per locale: the whole site is
 * pre-rendered at build time, so there is no runtime win from splitting the
 * dictionaries, and a static map keeps `getDictionary` synchronous — which in
 * turn keeps every page component synchronous.
 *
 * Each one is read through the edition being built (see `src/editions`), which
 * may retell a few lines of it. That happens once, here, so no page or
 * component needs to know editions exist.
 */
const DICTIONARIES: Record<Locale, Dictionary> = {
  en: withEditionCopy(en, 'en'),
  es: withEditionCopy(es, 'es'),
  fr: withEditionCopy(fr, 'fr'),
  ar: withEditionCopy(ar, 'ar'),
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

export type { Dictionary } from './types';
