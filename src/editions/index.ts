import 'server-only';

import { DEFAULT_LOCALE, LOCALES, type Locale } from '@/config/i18n';
import { RESUME_URL, SKILLS } from '@/config/site';
import { PROJECTS, type Project } from '@/content/projects';
import { WHAT_I_DO_CARDS, type WhatIDoCardId } from '@/content/what-i-do';
import type { Dictionary } from '@/dictionaries/types';

import backend from './backend';
import fde from './fde';
import frontend from './frontend';
import fullstack from './fullstack';
import product from './product';
import type { Edition, EditionId } from './types';

/**
 * Which edition a build tells comes from `SITE_EDITION`, read on the server at
 * build time. It is deliberately not a `NEXT_PUBLIC_` variable and this module is
 * server-only: the copy of every other edition stays out of the client bundles,
 * so each build ships its own edition and nothing else.
 */

const EDITIONS: Record<EditionId, Edition> = { product, backend, frontend, fullstack, fde };

/** Served at the main domain, and the only edition search engines are allowed to index. */
export const PRIMARY_EDITION: EditionId = 'product';

function isEditionId(value: string): value is EditionId {
  return Object.hasOwn(EDITIONS, value);
}

function selectedEdition(): EditionId {
  const requested = process.env.SITE_EDITION?.trim();
  if (!requested) return PRIMARY_EDITION;
  if (!isEditionId(requested)) {
    throw new Error(
      `SITE_EDITION="${requested}" is not an edition. Expected one of: ${Object.keys(EDITIONS).join(', ')}.`,
    );
  }
  return requested;
}

/** `lead` first, then everything else in `all` in its usual order. */
function leadWith<T>(all: readonly T[], lead: readonly T[]): T[] {
  return [...new Set([...lead, ...all])];
}

/**
 * Every part of the copy an edition overrides, as dotted paths. Lists record
 * their length too, so a list translated with an item missing shows up as a
 * different path rather than slipping through.
 */
function overriddenPaths(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) return [`${path}[${value.length}]`];
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      child === undefined ? [] : overriddenPaths(child, path ? `${path}.${key}` : key),
    );
  }
  return [path];
}

/**
 * The same rule the dictionaries live by, applied to editions: a pitch retold in
 * one language has to be retold in all of them. Checked for every edition, not
 * just the one being built, so a gap fails the very next build.
 */
function assertTranslatedEverywhere(id: EditionId, { copy }: Edition) {
  const expected = new Set(overriddenPaths(copy[DEFAULT_LOCALE]));

  for (const locale of LOCALES) {
    const actual = new Set(overriddenPaths(copy[locale]));
    const missing = [...expected].filter((p) => !actual.has(p));
    const extra = [...actual].filter((p) => !expected.has(p));
    if (missing.length === 0 && extra.length === 0) continue;

    throw new Error(
      [
        `Edition "${id}" overrides different copy in "${locale}" than in "${DEFAULT_LOCALE}".`,
        missing.length ? `  Missing in ${locale}: ${missing.join(', ')}` : '',
        extra.length ? `  Only in ${locale}: ${extra.join(', ')}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    );
  }
}

for (const [id, edition] of Object.entries(EDITIONS)) {
  assertTranslatedEverywhere(id as EditionId, edition);
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/** Objects merge key by key; anything else — a list included — is replaced whole. */
function overlay(base: unknown, override: unknown): unknown {
  if (override === undefined) return base;
  if (!isPlainObject(base) || !isPlainObject(override)) return override;

  const merged: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(override)) {
    merged[key] = overlay(base[key], value);
  }
  return merged;
}

const selectedId = selectedEdition();
const selected = EDITIONS[selectedId];

/** The edition this build tells, with its orderings resolved against the shared content. */
export const EDITION: {
  id: EditionId;
  /**
   * Whether search engines may index this build. Only the primary edition at
   * the main domain is listed; every other build is unlisted — reachable by
   * anyone holding its link, findable by no one. `SITE_UNLISTED=1` unlists a
   * build of the primary edition too: `scripts/build.mjs` sets it for every
   * edition it builds for a host of its own, and it suits a staging deploy.
   */
  listed: boolean;
  role: string;
  keywords: string[];
  resumeUrl: string;
  skills: string[];
  cards: WhatIDoCardId[];
  projects: Project[];
} = {
  id: selectedId,
  listed: selectedId === PRIMARY_EDITION && process.env.SITE_UNLISTED !== '1',
  role: selected.role,
  keywords: selected.keywords,
  resumeUrl: selected.resumeUrl ?? RESUME_URL,
  skills: leadWith(SKILLS, selected.skills),
  cards: leadWith(WHAT_I_DO_CARDS, selected.cards),
  projects: leadWith(
    PROJECTS,
    selected.projects.flatMap((projectId) => PROJECTS.filter(({ id }) => id === projectId)),
  ),
};

/** A locale's dictionary as this edition tells it. */
export function withEditionCopy(dictionary: Dictionary, locale: Locale): Dictionary {
  // Sound because the copy is a DeepPartial<Dictionary>: every value it sets
  // has the type the dictionary declares at that path.
  return overlay(dictionary, selected.copy[locale]) as Dictionary;
}
