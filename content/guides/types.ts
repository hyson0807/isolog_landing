import type { Table } from "@/components/guides/DataTable";
import type { SourceKey } from "./sources";

/** Groups guides on the /guides index. Add a new one here when needed. */
export const CATEGORIES = ["Dosing", "Side effects", "Daily life", "Basics"] as const;
export type Category = (typeof CATEGORIES)[number];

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
  /** Opening paragraph: answer the question in the first two sentences. */
  lede: string;
  /** Optional interactive block. It opens the page, and the lede moves below it. */
  tool?: "cumulative-dose";
  /**
   * `p` and `ul` text may link to other pages with [label](/path). Link the
   * first natural mention of a topic another guide covers.
   */
  sections: {
    h: string;
    p?: string[];
    ul?: string[];
    table?: Table;
    /** Optional link shown at the end of the section. */
    link?: { href: string; label: string };
  }[];
  /** Shown on the page and emitted as FAQPage schema. Must match the page text. */
  faqs: { q: string; a: string }[];
  /** At least two. Every factual statement should trace back to one of these. */
  sources: SourceKey[];
};
