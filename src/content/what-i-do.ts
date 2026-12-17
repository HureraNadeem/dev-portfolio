/**
 * The "What I do" cards on the home page, in the order they appear unless the
 * edition being built leads with others (see `src/editions`). Each card's copy
 * lives in the dictionaries under `home.cards`; its artwork and logos are markup
 * and stay in `features/home/what-i-do.tsx`.
 */
export const WHAT_I_DO_CARDS = ['frontend', 'backend', 'cloud', 'ai'] as const;

export type WhatIDoCardId = (typeof WHAT_I_DO_CARDS)[number];
