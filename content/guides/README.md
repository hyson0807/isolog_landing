# Guides

Search-facing articles at `/guides/<slug>`. One file per guide.

## Add a guide

1. Copy an existing file in this folder and rename it to the slug, for example `accutane-hair-loss.ts`. The slug is the URL, so use the phrase people type into Google.
2. Fill in every field. `types.ts` explains each one.
3. Import it in `index.ts` and add it to `GUIDES`.

That is all. The `/guides` index, the sitemap, related links, breadcrumbs and the Article and FAQ structured data are generated from `GUIDES`.

## Rules

- **Sources first.** This is health content. Every factual statement must come from a page listed in `sources.ts` (official health services, professional bodies, peer-reviewed papers). Add the source there, then cite its key.
- **No dosing advice.** Describe what official sources say. Anything about a reader's own dose is "ask your prescriber".
- **Answer early.** The `lede` answers the question in two sentences. Each `faqs` answer stands on its own.
- **One topic per guide.** If two guides would target the same search, extend the existing one.
- **Change `updated`** whenever the content changes. Never change a `slug` after publishing; add a redirect in `next.config.ts` if you must.
- **Tie it back.** End with one section on how IsoLog helps with this specific problem.

## Links and tables

- `p` and `ul` text can link inside the site: `[cumulative dose](/guides/accutane-cumulative-dose-calculator)`. Give each guide at least two such links, and link to a new guide from at least two older ones. `faqs` and `lede` stay plain text, because they also go into the structured data and meta tags.
- A section can carry a `table` (caption, head, rows).
- Run `npm run seo:check` after a build. It reports broken links, orphans and bad meta lengths.
- US rules on iPLEDGE changed on November 15, 2026. MedlinePlus still shows the old ones, so use the FDA pages for anything about iPLEDGE.

## Interactive blocks

A guide can set `tool` to open the page with a component; its lede then follows the tool. Tools live in `components/guides/` and are mapped in `app/guides/[slug]/page.tsx`.
