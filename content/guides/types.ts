import type { Table } from "@/components/guides/DataTable";
import type { SourceKey } from "./sources";

/** Groups guides on the /guides index. Add a new one here when needed. */
export const CATEGORIES = ["Dosing", "Side effects", "Daily life", "Basics"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Photo = {
  /** File name in assets/guides, without the extension. */
  photo: string;
  alt: string;
};

/**
 * A piece of a section. A plain string is a paragraph. Paragraphs and list
 * items are rich text: **bold**, [label](/path) for a page on this site and
 * [label](src:key) for an entry in sources.ts.
 */
export type Block =
  | string
  | { ul: string[] }
  | { h3: string }
  | { table: Table }
  | (Photo & { caption?: string });

/** Screenshots in public/app. */
export type Screen = "home" | "calendar" | "dosage" | "community" | "counselor";

export type Guide = {
  /** URL: /guides/<slug>. Use the phrase people search for. Never change it after publishing. */
  slug: string;
  category: Category;
  /** ISO dates. `updated` feeds the sitemap, the visible date and the Article schema. */
  published: string;
  updated: string;
  /** <title> and Article headline. Keep under ~50 characters. */
  title: string;
  h1: string;
  /** Meta description, 120 to 155 characters. */
  description: string;
  /** One line for the /guides index and "related guides" lists. */
  summary: string;
  /** `text` is the short headline printed on the photo; "\n" breaks the line. */
  cover: Photo & { text: string };
  /** Three short lines that answer the question. Shown in the summary box. */
  takeaways: string[];
  /** One or two paragraphs that open with the reader's situation. */
  intro: string[];
  /** Optional interactive block. It opens the page, and the cover moves below it. */
  tool?: "cumulative-dose";
  /** Headings are numbered on the page, so do not type the number. */
  sections: { h: string; body: Block[] }[];
  /** One guide to send the reader to, with the reason in `text` (rich text). */
  next: string;
  /** Closing block: how IsoLog helps with this topic, next to a real screenshot. */
  app: { h: string; text: string; screen: Screen };
  /** Shown on the page and emitted as FAQPage schema. Must match the page text. */
  faqs: { q: string; a: string }[];
  /** At least two. Every factual statement should trace back to one of these. */
  sources: SourceKey[];
};
