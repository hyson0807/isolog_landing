import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import AppPanel from "@/components/guides/AppPanel";
import ArticleFrame, { WideCover, type Cover, type TocItem } from "@/components/guides/ArticleFrame";
import KeepReading from "@/components/guides/KeepReading";
import { formatGuideDate, getGuide, type Guide } from "@/content/guides";
import { SITE_URL } from "@/lib/constants";
import { OG_BASE } from "@/lib/seo";

/** What a hand-written article says about itself. Feeds the page, meta tags and schema. */
export type ArticleInfo = {
  /** With the leading slash. */
  path: string;
  title: string;
  description: string;
  h1: string;
  /** Last breadcrumb. */
  crumb: string;
  published: string;
  updated: string;
};

export const ARTICLE_P = "mt-4 text-[17px] leading-[1.75] text-ink-2";
export const ARTICLE_A =
  "text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink";
export const ARTICLE_UL =
  "mt-4 space-y-2 pl-5 list-disc text-[17px] leading-[1.75] marker:text-ink-3 text-ink-2";

export function articleMetadata(a: ArticleInfo): Metadata {
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: a.path },
    openGraph: {
      ...OG_BASE,
      type: "article",
      url: `${SITE_URL}${a.path}`,
      title: a.title,
      description: a.description,
    },
  };
}

function structuredData(a: ArticleInfo) {
  const url = `${SITE_URL}${a.path}`;
  const organization = { "@id": `${SITE_URL}/#organization` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "IsoLog",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
      },
      {
        "@type": "Article",
        headline: a.title,
        description: a.description,
        image: `${SITE_URL}/og.png`,
        mainEntityOfPage: url,
        inLanguage: "en",
        datePublished: a.published,
        dateModified: a.updated,
        author: organization,
        publisher: organization,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: a.crumb, item: url },
        ],
      },
    ],
  };
}

export function ArticleSection({
  id,
  h,
  children,
}: {
  id: string;
  h: string;
  children: ReactNode;
}) {
  return (
    <Reveal className="mt-20">
      <h2
        id={id}
        className="scroll-mt-24 text-balance text-2xl font-medium leading-snug tracking-tight text-ink sm:text-[30px]"
      >
        {h}
      </h2>
      {children}
    </Reveal>
  );
}

// Frame for hand-written pages such as the tracker and community ones, which
// do not fit the guide format (guides cite health sources only). The body is
// ArticleSections.
export default function ArticlePage({
  info,
  summary,
  cover,
  lede,
  toc,
  next,
  nextTitle,
  app,
  schema,
  children,
}: {
  info: ArticleInfo;
  /** One line under the title. */
  summary: string;
  cover: Cover;
  lede: ReactNode;
  /** The ids of the ArticleSections, in order. */
  toc: TocItem[];
  /** Guide slugs for the "Keep reading" block. */
  next: string[];
  nextTitle?: string;
  /** What IsoLog does for this topic. */
  app: Guide["app"];
  /** JSON-LD, when the default one does not fit. */
  schema?: object;
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex-1">
        <ArticleFrame
          crumb={info.crumb}
          h1={info.h1}
          top={
            <>
              <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-ink-2">{summary}</p>
              <WideCover cover={cover} />
            </>
          }
          toc={toc}
        >
          <p className="text-lg leading-[1.7] text-ink sm:text-xl">{lede}</p>
          <p className="mt-6 text-sm text-ink-3">
            By the{" "}
            <Link href="/about" className={ARTICLE_A}>
              maker of IsoLog
            </Link>
            . Last updated{" "}
            <time dateTime={info.updated}>{formatGuideDate(info.updated)}</time>
          </p>

          {children}

          <div className="mt-20">
            <AppPanel {...app} />
          </div>
          <p className="mt-10 rounded-2xl bg-white px-6 py-5 text-sm leading-relaxed text-ink-2">
            This page is general information only, not medical advice. Always
            consult your dermatologist about your treatment and dose. The cover
            photo is an AI-generated illustration.
          </p>
        </ArticleFrame>

        <KeepReading
          guides={next.map(getGuide).filter((g) => g !== undefined)}
          title={nextTitle}
        />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema ?? structuredData(info)) }}
      />
    </>
  );
}
