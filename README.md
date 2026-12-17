# Hurera's dev portfolio 💯

Hit the live example, [click here](https://hurera.dev) 🚀

This repository contains the source code and for my personal dev portfolio website. The website showcases my experience, education, and projects as a full stack developer.

## Features

- **About Me**: Provides an overview of my background, skills, and expertise.
- **Experience**: Highlights my professional experience, including previous work positions and projects.
- **Education**: Displays my educational background, including degrees and certifications.
- **Projects**: Showcases a selection of my notable projects, providing details about their features and technologies used.
- **Contact**: Offers a convenient way for visitors to get in touch with me.

## Technologies Used

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- React Awesome Reveal
- ESLint + Prettier
- Multilingual (en / es / fr / ar) with RTL support
- Light / dark theme with system preference support

## Project structure

All application code lives under `src/`, so the repository root holds nothing but
tooling config. `src/app/` is kept purely as the routing layer — every non-route
file lives in a dedicated top-level folder next to it.

```
public/                     Static files served as-is at the site root
  assets/{fonts,images,resume}
src/
  app/                      Routing layer ONLY (App Router)
    [lang]/                 Every page lives under a locale prefix
      layout.tsx            Root layout: <html lang/dir>, metadata, chrome
      page.tsx              /{lang}
      {contact,education,experience,projects}/page.tsx
      not-found.tsx         404
    robots.ts sitemap.ts    Metadata file conventions
    llms.txt/route.ts       Curated index for answer engines
  components/               Shared, route-agnostic UI
    icons/                  SVG illustrations & tech logos as React components
    layout/                 Site chrome: navbar, footer, wrapper, scroll-to-top
    ui/                     Small reusable primitives
  features/                 Route-scoped composition, one folder per page
    home/                   greeting, what-i-do (+ its card)
    education/              education-view (+ course-card)
    experience/             experience-view (+ experience-card)
    projects/               projects-view (+ project-card)
    contact/                contact-view
    not-found/              not-found-view (the 404)
  config/site.ts            Single source of truth for site metadata + routes
  config/i18n.ts            Locales, text direction, path helpers
  content/                  Locale-independent facts (companies, projects, courses)
  dictionaries/             One file per locale + the shared Dictionary type
  editions/                 One file per edition: copy and ordering laid over the dictionaries
  lib/                      Framework/third-party setup (Font Awesome)
  styles/globals.css        Global stylesheet & @font-face declarations
```

Root config: `next.config.ts`, `tsconfig.json`, `tailwind.config.js`,
`postcss.config.js`, `eslint.config.mjs`, `.prettierrc.json`, `.env.example`.

Conventions:

- **Files and folders are kebab-case**; components are `PascalCase` exports.
- **A component lives in `features/` if exactly one route renders it**, and in
  `components/` once it is shared. Cards are colocated with the view that uses
  them rather than pooled in a global bucket.
- **`public/` contains static files only** — never `.ts`/`.tsx`. SVGs that are
  React components belong in `src/components/icons/`.
- **Import aliases**: `@/*` resolves to `src/*`, `@public/*` to `public/*`
  (used for statically imported images). No `../../..` climbing.
- **`src/config/site.ts` is the single source of truth** for the site URL,
  metadata and navigation; the navbar, sitemap, robots and JSON-LD all read
  from it, so adding a route means editing one array.

## Code quality

| Command                | What it does                                      |
| ---------------------- | ------------------------------------------------- |
| `npm run check`        | Everything below, in order — use this before a PR |
| `npm run typecheck`    | `tsc --noEmit`                                    |
| `npm run lint`         | ESLint                                            |
| `npm run lint:fix`     | ESLint with autofix                               |
| `npm run format`       | Prettier, writes in place                         |
| `npm run format:check` | Prettier, fails instead of writing                |

**ESLint** composes `eslint-config-next` with `typescript-eslint`'s recommended
rules, then `eslint-config-prettier` last so the linter never argues with the
formatter about the same line. Beyond the defaults it enforces `prefer-const`,
`no-var`, `eqeqeq`, and `no-unused-vars` (prefix a name with `_` to keep it
deliberately). `no-console` is on because this is a static export with no server
to log to — a stray `console.log` ships straight to a visitor's devtools —
though `console.warn` and `console.error` stay allowed.

**Prettier** is configured in `.prettierrc.json`: semicolons, single quotes,
2-space indent, 100 column width. `prettier-plugin-tailwindcss` sorts class
strings into Tailwind's canonical order, which is safe because the cascade is
decided by the order utilities appear in the generated stylesheet, not by their
order in the `class` attribute.

**`git blame`** — the repo was reformatted in one sweep, so
`.git-blame-ignore-revs` lists that commit. GitHub honours the file on its own;
locally it is one command per clone:

```bash
git config blame.ignoreRevsFile .git-blame-ignore-revs
```

## Theming

Light and dark, with the reader's choice remembered and the system preference
respected until they make one.

**One set of tokens, no `dark:` sprinkled through components.** The palette in
`tailwind.config.js` resolves through CSS variables, so the utilities already in
the markup (`bg-main-bg-color`, `text-text-color`, …) are theme-aware on their
own. Only a handful of places — the toggle knob, the 404 illustration — need an
explicit `dark:` variant. Channels are stored space-separated so Tailwind's
opacity modifiers still work (`bg-card-bg-color/60`).

**The dark palette is deliberately not black.** The light theme is a soft
off-white rather than pure white, so its counterpart is an elevated charcoal
(`#24282b`) rather than `#000`. Pure black behind off-white text produces
halation that makes long passages harder to read, and this site is mostly long
passages.

**Three states, in precedence order:** no stored choice follows
`prefers-color-scheme`; an explicit choice wins in either direction; and the
`data-theme` attribute on `<html>` is what both the tokens and Tailwind's
`dark:` variant key off. A blocking inline script in `<head>` resolves and
stamps that attribute before first paint — an effect would run after paint and
flash the wrong palette. If the OS theme changes while the page is open, it is
followed only when the reader has not chosen for themselves.

## Internationalisation

The site is published in English, Spanish, French and Arabic. Everything a
reader sees is translated — nothing falls back to English mid-page, because a
partially translated page reads as thin content to a search engine and as
broken to a person.

**How it is wired.** `src/app/[lang]/` holds every route, so each locale gets
real URLs (`/es/experience`, `/ar/projects`) rather than a query string or a
cookie. Translatable prose lives in `src/dictionaries/<locale>.ts`; facts that
are the same in every language — company names, logos, tech stacks, course
titles — live in `src/content/` and are never duplicated per locale.

**Adding a locale** means adding it to `LOCALES` in `src/config/i18n.ts` and
writing one dictionary file. Everything else — routing, hreflang, the sitemap,
the switcher, `llms.txt` — is derived from that list. Because each dictionary
must satisfy the `Dictionary` type, a missing translation is a compile error
rather than an English string leaking into a Spanish page.

**Search and answer engines.** The three ways multilingual sites usually lose
traffic are all handled structurally rather than by remembering:

- **hreflang** is generated in one place (`src/lib/seo.ts`) from the locale
  list, so every cluster is reciprocal, self-referencing and carries
  `x-default`. A single missing return link makes Google discard the entire
  cluster, so this is not left to hand-maintained tags. The same alternates are
  repeated in `sitemap.xml`.
- **No language sniffing.** There is no IP or `Accept-Language` redirect
  anywhere. Googlebot crawls mostly from US addresses, so sniffing would hide
  every non-English version from it. Readers choose from the switcher, which
  keeps them on the page they are already reading.
- **Human-reviewed translations.** Unedited machine translation is treated as
  scaled content abuse and can suppress rankings across _all_ locales including
  the English original, so translations here are written, not piped through an
  API.

`dir="rtl"` on `<html>` drives the Arabic build; spacing uses logical
properties (`ps-`/`pe-`/`me-`) so it mirrors without a parallel stylesheet.

## Architecture

- **Static Site Generation (SSG)** — the site is fully pre-rendered to static
  HTML at build time via `output: 'export'`, so it can be served from any static
  host (Netlify, Vercel, GitHub Pages, S3, …) with no server runtime.
- **App Router** — routes live under `src/app/`, each page is a server component
  that exposes SEO metadata through the Next.js **Metadata API** and delegates
  its markup to the matching slice in `src/features/`.
- **SEO built in** — per-page `<title>`/description, canonical URLs, Open Graph
  and Twitter cards, JSON-LD `Person` structured data, and generated
  `robots.txt` (`src/app/robots.ts`) and `sitemap.xml` (`src/app/sitemap.ts`).

## Illustrations

- Undraw

## Deployment

The website is deployed and accessible at [hurera.dev](https://hurera.dev)

The production URL used for canonical tags, Open Graph and the sitemap can be
overridden at build time with the `NEXT_PUBLIC_SITE_URL` environment variable —
see `.env.example` for the expected format, and for the other build-time
variables.

## Run the project locally

To run the project locally, follow these steps:

1. Clone the repository: `git clone https://github.com/HureraNadeem/dev-portfolio`
2. Install the required dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open your browser and visit `http://localhost:3000` to view the website.

To generate the static production build, run `npm run build` — the exported
site is written to the `out/` directory.

Before opening a pull request, run `npm run check` (typecheck, lint, format).

Feel free to explore the source code and modify it to create your own portfolio website. If you have any questions or suggestions, feel free to reach out to me.

## Special Shoutout:

A special shoutout to [Ashutosh Hathidara](https://github.com/ashutosh1919) and [Muhammad Kumail](https://github.com/mkumail1) as most of the UI inspiration has been taken from their portfolio websites.
