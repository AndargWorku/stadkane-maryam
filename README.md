# St. Tsadkane Mariam Monastery — Website

A bilingual (Amharic / English), frontend-only website for **St. Tsadkane Mariam Monastery** (ጻድቃነ ማርያም ገዳም), built to present the monastery's life of prayer, worship, teaching and pilgrimage with a dignified Ethiopian Orthodox visual identity.

The site is fully static: no backend, database, authentication or external API is required. All content lives in local JSON files, and every page is pre-rendered at build time.

## Features

- **Bilingual** — complete English and Amharic content with an instant language switcher (persisted in a cookie). URLs stay the same for both languages.
- **Pages** — Home, About, Religious Services, Teachings (list + article pages), Events & Calendar (list + detail pages), Gallery (albums + lightbox + videos), Sermons & Media (audio player + video embeds), Visit Us (practical info + map), Contact (channels, social links, FAQ).
- **Search** — client-side search across pages, teachings, events, sermons and gallery albums (`/` or `Ctrl/Cmd + K`).
- **Theme** — light and dark mode with system preference detection and persistence.
- **Design** — Tailwind CSS v4 with burgundy / gold / cream tokens, Ethiopian cross and *tibeb* ornament motifs, serif display type paired with Noto Ethiopic for Amharic, scroll-reveal animations, arch shapes and paper grain.
- **Accessibility** — semantic landmarks, skip link, focus styles, keyboard-navigable lightbox, dialogs and filters, reduced-motion support.
- **SEO & AI indexing** — per-page titles, descriptions, canonical URLs, Open Graph/Twitter cards with image dimensions, alt text and locales, JSON-LD (Organization, PlaceOfWorship, WebSite, WebPage, BreadcrumbList, Article, Event, FAQPage, ItemList, ImageGallery), `sitemap.xml`, `robots.txt` welcoming search and AI crawlers, `llms.txt` / `llms-full.txt`, web manifest and PNG icons.
- **Static output** — pre-rendered HTML with `nitro.prerender` (`failOnError: true`).

## Tech stack

- [Nuxt 4](https://nuxt.com) (Vue 3, TypeScript)
- Tailwind CSS v4 via `@tailwindcss/vite`
- `lucide-vue-next` icons
- `@resvg/resvg-js` (dev dependency) for generating the Open Graph image
- Google Fonts: Cormorant Garamond, Manrope, Noto Sans Ethiopic, Noto Serif Ethiopic

## Getting started

Requires Node.js 20+ (developed on Node 22).

```bash
npm install          # install dependencies (also runs nuxt prepare)
npm run assets       # (re)generate illustrations, audio samples, favicon and OG image
npm run dev          # start the dev server at http://localhost:3000
npm run generate     # build the fully static site into .output/public
npm run preview      # preview the generated site
npm run typecheck    # run vue-tsc type checking
```

### Environment

| Variable                | Default                              | Purpose                                   |
| ----------------------- | ------------------------------------ | ----------------------------------------- |
| `NUXT_PUBLIC_SITE_URL`  | `https://www.tsadkanemariam.org`     | Canonical base URL used for SEO / sitemap |

## Project structure

```
app/
  app.vue                  Root app shell (layout + page)
  error.vue                Custom error / 404 page
  assets/css/main.css      Tailwind v4 theme tokens, utilities and components
  components/              Header, footer, cards, media players, lightbox, search, etc.
  composables/             useLocale, useContent, useSite, useTheme, useSearch, usePageSeo
  utils/seo-schema.ts      JSON-LD builders and shared schema constants
  layouts/default.vue      Default layout
  pages/                   File-based routes
  plugins/reveal.client.ts Scroll-reveal directive (v-reveal)
content/
  site.json                Shared contact details, social links, map URLs
  en/*.json                English content for every page
  am/*.json                Amharic content for every page
public/                    Generated illustrations, audio, icons, OG image, robots.txt, llms*.txt, site.webmanifest
scripts/generate-assets.mjs  Generates all visual and audio placeholders
server/routes/sitemap.xml.ts Dynamic XML sitemap
nuxt.config.ts             Fonts, theme bootstrap, runtime config, prerender routes
```

## Editing content

- Every page has its own file in `content/en/` and `content/am/` (`home`, `about`, `services`, `teachings`, `events`, `gallery`, `sermons`, `visit`, `contact`), plus shared interface strings in `ui.json`.
- Keep both languages in sync: the two locales must share the same keys and the same slugs for teachings and events.
- When adding or removing a teaching or an event, also update the prerender route list in `nuxt.config.ts` (the sitemap reads the slugs automatically from the English content files). All other pages are discovered by crawling links.
- Icons in content JSON map to the icon registry in `app/components/Icon.vue` (kebab-case names such as `map-pin`, `church`, `book-open`). Unknown icon names fall back to a sparkle icon.
- Contact details and social URLs live in `content/site.json` and are shared by the header, footer, contact page and media pages.

## Generated assets

All visuals and audio in `public/` are original placeholders generated by `scripts/generate-assets.mjs`:

- 33 SVG illustrations (hero, welcome, about, visit gate, 6 teachings, 7 feasts, 16 gallery images) in a consistent Ethiopian Orthodox-inspired palette, using tukul-style monastery churches with conical roofs, ornate Ethiopian crosses, the icon of Our Lady Mary with the Child, chalice, censer and ceremonial umbrellas.
- 4 thirty-second WAV tone samples in `public/audio/` used by the audio sermon player.
- `favicon.svg`, PNG icons (`favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`), `images/og-cover.png` (1200×630) and 1200px PNG previews of the teaching/event illustrations for structured data (rendered with resvg).
- `site.webmanifest`, `robots.txt`, `llms.txt` and `llms-full.txt` are maintained as static files in `public/`.

Replace any of them with real photographs or approved media by keeping the same file paths (or updating the paths in the JSON files). To regenerate placeholders, run `npm run assets`.

## Content notes & placeholders

This project was built without verified official records from the monastery. Please confirm and replace the following before publishing:

- **Contact details** — phone/WhatsApp (`+251 97 300 6568`), email (`debremitmaktasdqanemariam@gmail.com`) and the Commercial Bank of Ethiopia account (`1000075736677`) are set in `content/site.json` and bilingual contact/visit content. Social media URLs are intentionally left empty until official pages are confirmed.
- **Map location** — map links point to the monastery's coordinates near Sela Dingay (`9.9484583, 39.639555`), based on public sources; confirm the pin with the monastery before publishing. Travel times and programme details should still be confirmed locally.
- **About page history** — the timeline and overview follow the history supplied by the monastery: foundation under Emperor Zara Yaqob, the tabot brought from Egypt via Sudan, the hiding of the treasures during Gragn Mohammed's invasion, rebuilding in 1948 E.C. (1955/56 G.C.), the new church under construction and the annual feasts (Meskerem 21, Hidar 21, Tir 21, Ginbot 21, Nehase 16). The Amharic text is the primary source; the English is a translation.
- **Mission, vision and values** — drafted as starting points and marked as such on the page.
- **Service schedule** — marked `verified: false` in `content/{en,am}/services.json`; until confirmed, the Services page shows a "schedule being confirmed" card instead of unverified times.
- **Events** — feast dates follow the Ethiopian Orthodox Tewahedo liturgical calendar for 2027–2028 (2019–2020 E.C.) and should be confirmed by the monastery; programme details are marked as to be confirmed.
- **Sermons & audio** — the four audio tracks are generated tone samples, not real recordings; videos are placeholders pointing to the YouTube homepage until approved videos are available.
- **Illustrations** — all images are generated illustrations, not photographs, and are credited as such in the gallery.
- **Gallery** — captions describe illustrative scenes; replace with real approved photographs where possible.

## Deployment

`npm run generate` outputs a static site to `.output/public` that can be hosted on any static host (Netlify, Cloudflare Pages, GitHub Pages, S3, nginx, etc.). Set `NUXT_PUBLIC_SITE_URL` to the production domain at build time so that canonical links, Open Graph URLs and the sitemap use the correct address. Also update the domain in `public/robots.txt`, `public/llms.txt` and `public/llms-full.txt` if it changes.

## License

Content and illustrations © St. Tsadkane Mariam Monastery. Code provided for the monastery's website.
