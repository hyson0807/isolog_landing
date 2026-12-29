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
- **Answer early.** The three `takeaways` answer the question on their own. Each `faqs` answer stands on its own.
- **One topic per guide.** If two guides would target the same search, extend the existing one.
- **Change `updated`** whenever the content changes. Never change a `slug` after publishing; add a redirect in `next.config.ts` if you must.
- **Tie it back.** `app` closes the guide: how IsoLog helps with this specific problem, next to a real screenshot. Keep the app out of the sections above it.

## How a guide reads

The order is fixed by the page: title, cover photo, "The short version", intro, numbered sections, one guide to read next, the app, questions, sources.

- **Intro:** open with the moment the reader is in ("It is 11 pm and you cannot remember whether you took it"), then say what the page settles. No definitions first.
- **Sections:** 3 to 6, each answering one question. Short paragraphs of two or three sentences.
- **Bold:** one phrase per paragraph, the one a skimmer needs. Never whole sentences, never brand names.
- **Be concrete.** Work an example in milligrams, name the day, give the question to ask. When sources disagree, show both.
- **The claim is the subject, not the source.** Write "Acne can [get worse for 1 to 2 months](src:aadSkin)", not "The AAD says acne can get worse". Name the source only when sources disagree, or when who said it changes how much to trust it. List the key in `sources`.

## Check before publishing

Read the guide once per question. A "no" means rewrite, not polish.

1. **Answer:** do the title, takeaways and first section answer the search on their own, with a number or an action?
2. **Plain:** would a 15-year-old on their first box follow it? Explain a term the first time (mg/kg, triglycerides), and give weights in kg and lb.
3. **Next step:** does each section leave the reader with something to do, ask or stop doing?
4. **Normal or urgent:** can the reader tell which symptoms are expected and which need a call? Use the three levels in `accutane-side-effects` (emergency / stop and call / tell your doctor), taken from the Medication Guide in the US label. No other guide may contradict them.
5. **True today:** is every number in the source, with the right year and study size? Say so when a study is small or had no comparison group.
6. **Honest:** where sources disagree or nobody knows, does the page say that?
7. **Follow-up:** does it answer the next question ("I already did it", "it came back high", "what if it does not work")?
8. **No padding:** delete clever lines and captions that carry no information.

Then read it from top to bottom without stopping, as someone who does not care about the site. A guide that is easy to read is not one with short sentences. It is one where the reader always knows why the next line is there.

9. **Outline:** do the headings alone tell the story? Use a question people ask, or the answer itself. Not a label such as "What you gain".
10. **Reader's order:** does the first section answer what they came for tonight? Background and history go last.
11. **First sentence:** does each section open with the answer, and explain after it?
12. **Said once:** a point appears in the takeaways and once in the body. `faqs` are for questions the body does not answer directly, or the two or three that people search for word for word.
13. **Links between sentences:** can you hear "because", "but" and "so"? A row of short separate statements is as tiring as one long sentence.
14. **One number per point:** round it ("nearly 20,000", "fewer than 1 in 4") and keep the one that changes what the reader does.
15. **Every table cell says something.** "Listed by DermNet" is not information.
16. **No announcing:** cut "This page covers" and "Here is how". Start.

Known traps: MedlinePlus on isotretinoin was last revised in 2018, so check brands and iPLEDGE elsewhere. A low daily dose and a low total dose are different things.

## Photos

- One cover and usually two photos inside. A photo should add something the text does not, and its caption should be worth reading. Skip the caption if it only describes the photo.
- Files go in `assets/guides/<name>.jpg`, 1536x864. `scripts/build-images.mjs` makes the web sizes and the share image is drawn from the cover. Restart `npm run dev` after adding one.
- They are made with the OpenAI image playground (custom size 1536x864, quality High, JPEG). Prompts ask for candid documentary photos in natural light, with no text, logos or recognizable faces. Never generate skin before and after, a patient's face, or a branded package. The page tells readers the photos are AI-generated.
- `cover.text` is two short lines, about 20 characters each. Leave the lower left of the cover photo calm and dark for it.

## Links and tables

- A section's `body` is a list of blocks: a string (paragraph), `{ ul }`, `{ h3 }`, `{ table }` or a photo. Paragraphs and list items take `**bold**`, `[label](/path)` and `[label](src:key)`. Do not nest them.
- Give each guide at least two links to other guides, and link to a new guide from at least two older ones. `faqs` and `takeaways` stay plain text.
- Run `npm run seo:check` after a build. It reports broken links, orphans and bad meta lengths.
- US rules on iPLEDGE changed on November 15, 2026. MedlinePlus still shows the old ones, so use the FDA pages for anything about iPLEDGE.

## Interactive blocks

A guide can set `tool` to open the page with a component; its cover then follows the tool. Tools live in `components/guides/` and are mapped in `app/guides/[slug]/page.tsx`.
