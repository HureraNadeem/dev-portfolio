import type { Locale } from '@/config/i18n';
import type { ProjectId } from '@/content/projects';
import type { WhatIDoCardId } from '@/content/what-i-do';
import type { Dictionary } from '@/dictionaries/types';

/**
 * One site, told several ways. Each edition pitches the same person, the same
 * jobs and the same projects at a different kind of role — what leads, what the
 * headline says, which resume is attached — and each is built and served
 * separately (see `scripts/build.mjs`), so no edition ships a byte of another.
 */
export type EditionId = 'product' | 'backend' | 'frontend' | 'fullstack' | 'fde';

/**
 * Recursively optional, except that a list is always replaced whole: merging
 * one bullet list into another item by item would interleave two pitches.
 */
export type DeepPartial<T> = T extends readonly unknown[]
  ? T
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

/**
 * Text an edition tells differently, laid over the shared dictionaries. Anything
 * left out reads exactly as it does everywhere else — facts such as job titles,
 * dates and project descriptions are not an edition's to change.
 */
export type EditionCopy = DeepPartial<Dictionary>;

export type Edition = {
  /**
   * Job title in structured data and llms.txt. English, like the rest of the
   * JSON-LD; the title a reader sees comes from `copy` in their own language.
   */
  role: string;
  /** `<meta name="keywords">`. */
  keywords: string[];
  /** Skills to name first. The shared list in `config/site.ts` follows, minus repeats. */
  skills: string[];
  /** "What I do" cards to lead with; the rest keep their usual order behind them. */
  cards: WhatIDoCardId[];
  /** Projects to lead with; the rest keep their usual order behind them. */
  projects: ProjectId[];
  /** A resume written for this edition. Defaults to the shared one. */
  resumeUrl?: string;
  /**
   * Per-locale overrides of the dictionaries. Every locale has to override the
   * same keys — and the same number of items in each list — or the build fails,
   * so a pitch can never be retold in English and left as it was in Arabic.
   */
  copy: Record<Locale, EditionCopy>;
};
