# IsoLog Landing Page

Marketing landing page for [IsoLog](https://apps.apple.com/app/id6756465278) — an isotretinoin (Accutane) medication tracker. Built with Next.js + Tailwind CSS, served as static files by Cloudflare Workers at **https://isolog.app**.

## Pages

- `/` — landing page (hero and course in one pinned scene, 9 PM reminder, Iso, app gallery, guides, download)
- `/accutane-tracker` — tracker guide, comparison of tracking methods, personal account
- `/accutane-community` — Reddit, forums and the IsoLog community compared
- `/guides`, `/guides/<slug>` — search-facing articles, see `content/guides/README.md`
- `/faq` — questions about the app, from `content/faq.ts`, and the Free/Pro comparison (`/faq#plans`); medicine questions link to guides
- `/about` — who makes IsoLog and how the guides are written
- `/llms.txt` — plain-text site summary, generated from the guides
- `/privacy` — Privacy Policy
- `/terms` — Terms of Service

## Development

```bash
npm install
npm run dev    # http://localhost:3000
npm run build    # static files in out/
npm run preview  # serves out/ the way Cloudflare does, http://localhost:3000
```

## Deploy (Cloudflare Workers)

Pushing to `main` builds and deploys through Workers Builds. `npm run deploy` does the same from
your machine; use it only when the automatic build is broken.

- `next build` writes plain files to `out/` (`output: "export"`). No Worker code runs, so features
  that need a server (redirects in `next.config.ts`, route handlers that read the request, ISR) are
  not available.
- `wrangler.jsonc`: domain, 404 page and trailing-slash handling
- `public/_headers`, `public/_redirects`: response headers and redirects
- Every build gets a deployment id (the commit): `next.config.ts` adds it to script URLs and
  `scripts/stamp-deployment.mjs` to the response headers. Do not give `/_next/static` a long cache:
  header rules also apply to 404s, and a 404 saved while a deploy spreads would break the page for good
- `scripts/build-images.mjs` makes the resized WebP files that `next/image` asks for. It runs before
  `dev` and `build`; a new image in `public/app` (screenshots) or `assets/guides` (guide photos)
  needs nothing else, but restart `npm run dev`.

Settings on the `isolog.app` zone that affect search, all chosen on purpose:

- `www` goes to `isolog.app` through a Redirect Rule (308); `http` goes to `https` (Always Use HTTPS)
- Bot Preference Sync is off, so Cloudflare does not add lines to `robots.txt`
- AI crawler policy for Training is Allow. "Disallow" answers GPTBot and ClaudeBot with 403
- Email obfuscation and automatic Web Analytics are off, so pages are served exactly as built

## Reddit Pixel

Tracking is prepared but disabled. To enable:

1. Reddit Ads Manager → **Events Manager** → copy your Pixel ID (looks like `a2_xxxxxxxx`).
2. Paste it into `REDDIT_PIXEL_ID` in `lib/constants.ts`.
3. Redeploy.

Once enabled, the site fires `PageVisit` on load and a `Custom` event named `Download` when a store badge is clicked (see `lib/track.ts`).

## Key files

- `lib/constants.ts` — store URLs, support email, site URL, developer URL, pixel ID
- `lib/seo.ts` — `OG_BASE`, the shared Open Graph fields
- `app/page.tsx` — landing page sections
- `components/` — Header, Footer, StoreBadges, RedditPixel, LegalLayout, Reveal
- `app/globals.css` — `wide` (edge-to-edge frame of the header, footer and guide list) and `page-title`. Pages to read, such as articles and the FAQ, use a centered 760px column
- `components/guides/ArticleFrame.tsx` — layout of every article: title, cover and text in one centered column
- `components/ArticlePage.tsx` — meta tags, schema and page around hand-written articles (tracker, community)
- `components/landing/` — homepage scenes. The components only render markup; `motion.ts` finds the elements marked `data-m`
  and moves them with the scroll, and `landing.css` (scoped to `#landing`) holds the layout
- `components/landing/motion.ts` — scene timings (`playCourse` and below, in screen heights), wheel speed (`WHEEL`)
- `scripts/build-capsules.mjs` — draws `public/capsules.webp`, the 3D capsule frames. Run by hand after changing the look

### SEO checks

```bash
npm run build && npm run preview     # then, in another terminal:
npm run seo:check              # titles, canonicals, social tags, JSON-LD, broken links, inlinks
npm run seo:indexnow           # after a deploy is live: tells Bing and others what changed
```

When a hand-written page changes, bump its date in `PAGE_UPDATED` (`lib/seo.ts`).
It feeds the sitemap, the visible date and the Article schema.

### Metadata conventions

Next merges `metadata` **shallowly**, so a page that declares `openGraph` replaces
the root layout's object entirely. Four rules follow:

- Any page with its own `openGraph` must spread `OG_BASE` from `lib/seo.ts` first,
  or it silently loses `og:site_name`, `og:locale`, and `og:image`.
- Every page declares its own `alternates.canonical`. The root layout deliberately
  does not set one — it would be inherited, and a page that forgot to override it
  would self-canonicalize to the homepage and drop out of the index.
- `twitter` in the root layout holds only the card type. Adding a title there puts
  the homepage's title on every page's card.
- Do not put App Store or Play ratings in JSON-LD. Google's review snippet rules
  exclude ratings collected from other sites.
