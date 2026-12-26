import type { MetadataRoute } from "next";
import { GUIDES } from "@/content/guides";
import { SITE_URL } from "@/lib/constants";
import { PAGE_UPDATED } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(PAGE_UPDATED.home),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/accutane-tracker`,
      lastModified: new Date(PAGE_UPDATED.tracker),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/accutane-community`,
      lastModified: new Date(PAGE_UPDATED.community),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/isolog-vs-cleyra`,
      lastModified: new Date(PAGE_UPDATED.versusCleyra),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/guides`,
      // The index changes whenever a guide is added or edited.
      lastModified: new Date(
        GUIDES.map((g) => g.updated).sort().at(-1) ?? PAGE_UPDATED.home,
      ),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(PAGE_UPDATED.about),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date(PAGE_UPDATED.legal),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: new Date(PAGE_UPDATED.legal),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/delete-account`,
      lastModified: new Date(PAGE_UPDATED.legal),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
