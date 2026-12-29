import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, {
  ARTICLE_A as A,
  ARTICLE_P as P,
  ARTICLE_UL as UL,
  ArticleSection,
  type ArticleInfo,
} from "@/components/ArticlePage";
import DataTable from "@/components/guides/DataTable";
import {
  SITE_URL,
  APP_STORE_URL,
  DEVELOPER_URL,
  PLAY_STORE_URL,
} from "@/lib/constants";
import { OG_BASE, PAGE_UPDATED } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Accutane Tracker Guide for Your Isotretinoin Course",
  description:
    "A practical guide to tracking Accutane (isotretinoin): cumulative dose, daily doses, reminders, side effects and alcohol, from someone on it since 2020.",
  alternates: { canonical: "/accutane-tracker" },
  openGraph: {
    ...OG_BASE,
    type: "article",
    url: `${SITE_URL}/accutane-tracker`,
    title: "Accutane Tracker Guide for Your Isotretinoin Course",
    description:
      "How to track an Accutane (isotretinoin) course: cumulative dose, daily doses, reminders, side effects, and alcohol — and how IsoLog makes it one tap.",
  },
};

const PAGE_URL = `${SITE_URL}/accutane-tracker`;

const PUBLISHED = "2026-07-24";
const MODIFIED = PAGE_UPDATED.tracker;

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "IsoLog",
      alternateName: "Iso Log",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      sameAs: [APP_STORE_URL, PLAY_STORE_URL, DEVELOPER_URL],
    },
    {
      "@type": "Article",
      headline: "Accutane Tracker Guide for Your Isotretinoin Course",
      description:
        "A practical guide to tracking Accutane (isotretinoin): cumulative dose, daily doses, reminders, side effects, and alcohol.",
      image: `${SITE_URL}/og.png`,
      mainEntityOfPage: PAGE_URL,
      inLanguage: "en",
      datePublished: PUBLISHED,
      dateModified: MODIFIED,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Accutane Tracker",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

// What to read after this page: the guides that go deeper on its sections.
const NEXT_GUIDES = [
  "accutane-cumulative-dose-calculator",
  "missed-accutane-dose",
  "ipledge-program",
  "accutane-blood-tests",
  "low-dose-accutane",
  "accutane-dry-lips",
];

// Answers to "what is the best way to track Accutane" searches.
const COMPARISON = {
  caption: "Ways to keep track of an isotretinoin course",
  head: ["Method", "Good at", "Falls short on"],
  rows: [
    [
      "Notes app or paper",
      "Free, private, nothing to set up. Fine for questions and one-off symptoms.",
      "No reminders, and you add up the milligrams yourself.",
    ],
    [
      "Spreadsheet",
      "Totals, and any column you like.",
      "Awkward on a phone, so entries get skipped. No reminders.",
    ],
    [
      "Apple Health or a general pill reminder",
      "Reminders, and all your medicines in one list.",
      "Not built around an isotretinoin course: a cumulative goal in milligrams, dryness and drinking days.",
    ],
    [
      "An isotretinoin tracker such as IsoLog",
      "Dose, schedule, cumulative total, skin log and drinking days together.",
      "It covers this one course. Other medicines need their own reminder.",
    ],
  ],
};

const INFO: ArticleInfo = {
  path: "/accutane-tracker",
  title: "Accutane Tracker Guide for Your Isotretinoin Course",
  description:
    "A practical guide to tracking Accutane (isotretinoin): cumulative dose, daily doses, reminders, side effects and alcohol, from someone on it since 2020.",
  h1: "The Accutane tracker guide: stay on course from day one",
  crumb: "Accutane tracker",
  published: PUBLISHED,
  updated: MODIFIED,
};

export default function AccutaneTrackerPage() {
  return (
    <ArticlePage
      info={INFO}
      schema={STRUCTURED_DATA}
      summary="What to track, why the cumulative dose matters, and a personal account of six years on low-dose isotretinoin."
      cover={{
        photo: "tracker-cover",
        alt: "A hand resting on an open notebook next to a glass of water and a small dish of capsules",
        text: "Your course,\nfrom day one",
      }}
      lede="An Accutane (isotretinoin) course runs for months, and the results depend on taking it consistently. This guide covers what an accutane tracker does, why your cumulative dose matters, and how to keep doses, reminders, side effects, and alcohol all in one place."
      toc={[
        { id: "what", label: "What is an Accutane tracker?" },
        { id: "compare", label: "The best way to track Accutane" },
        { id: "cumulative-dose", label: "Cumulative dose, explained" },
        { id: "reminders", label: "Daily doses and reminders" },
        { id: "side-effects", label: "Side effects, skin and alcohol" },
        { id: "missed-dose", label: "What if I miss a dose?" },
        { id: "questions", label: "Questions between appointments" },
        { id: "personal-note", label: "A personal note" },
      ]}
      next={NEXT_GUIDES}
      nextTitle="Go deeper"
      app={{
        h: "How IsoLog helps",
        screen: "home",
        text: "IsoLog turns all of this into a few taps: log each dose, get reminded before you forget, watch your cumulative dose add up, and keep a skin and alcohol diary. It also has a community of people on isotretinoin and Iso, an AI assistant that knows your logs.",
      }}
    >
      <ArticleSection id="what" h="What is an Accutane tracker?">
        <p className={P}>
          An accutane tracker is a simple way to record every dose of
          isotretinoin you take over a course that usually lasts several
          months. Because the treatment works gradually and dermatologists
          often aim for a target total dose, a clear day-by-day record helps
          you stay consistent and see how far along you are. &quot;Accutane&quot;
          is the best-known brand name — Roaccutane, Isotinon, Claravis, and
          Absorica are the same active ingredient, isotretinoin — so the
          same tracking approach works no matter which one you take.
        </p>
      </ArticleSection>

      <ArticleSection id="compare" h="What is the best way to track Accutane?">
        <p className={P}>
          The one you will still be using in month five. If you only need
          a nudge to take a capsule, a general reminder is enough. If you
          also want the running total and your side effects in one place, a
          tracker made for isotretinoin saves the most work. We make
          IsoLog, so weigh this table with that in mind.
        </p>
        <DataTable {...COMPARISON} />
      </ArticleSection>

      <ArticleSection id="cumulative-dose" h="Cumulative dose, explained">
        <p className={P}>
          Your cumulative dose is the total amount of isotretinoin you take
          across your whole course, usually measured in milligrams.
          Dermatologists often set a target based on your body weight, so
          the running total is one of the most important numbers to watch. A
          tracker that adds up every logged dose automatically means you
          always know where you stand without doing the math yourself. Your
          own target is a conversation for you and your dermatologist. To see
          what the usual range looks like at your weight, use the{" "}
          <Link
            href="/guides/accutane-cumulative-dose-calculator"
            className={A}
          >
            cumulative dose calculator
          </Link>
          .
        </p>
      </ArticleSection>

      <ArticleSection id="reminders" h="Tracking daily doses & reminders">
        <p className={P}>
          The hardest part of a long course is simply not forgetting. A good
          routine looks like this:
        </p>
        <ul className={UL}>
          <li>Set your dose per pill once, then log each dose with one tap.</li>
          <li>
            Turn on a reminder at a time that fits your day, so a busy
            evening doesn&apos;t turn into a missed day.
          </li>
          <li>
            Keep alternate-day or every-few-days schedules easy to follow at
            a glance.
          </li>
          <li>Build a clean history you can review over the whole course.</li>
        </ul>
      </ArticleSection>

      <ArticleSection id="side-effects" h="Logging side effects, skin, and alcohol">
        <p className={P}>
          Isotretinoin shrinks the skin&apos;s sebaceous glands and reduces
          oil production, which is why it&apos;s prescribed for stubborn
          acne. Along the way it&apos;s worth logging how your skin responds
          — dryness, breakouts, and hydration — so you can see the trend
          rather than guessing. Here is{" "}
          <Link
            href="/guides/how-to-track-accutane-side-effects"
            className={A}
          >
            what to log and which symptoms should not wait
          </Link>
          .
        </p>
        <p className={P}>
          Alcohol is worth tracking too. Isotretinoin is processed by the
          liver, and so is alcohol, which is why many dermatologists
          recommend limiting drinking during treatment and monitor it with
          blood tests. Recording drinking days next to your doses keeps the
          full picture in one place. Always follow your doctor&apos;s
          guidance.
        </p>
      </ArticleSection>

      <ArticleSection id="missed-dose" h="What if I miss a dose?">
        <p className={P}>
          In general, don&apos;t take a double dose to catch up. Take your
          next scheduled dose as usual, and ask your healthcare provider if
          you&apos;re unsure. The best fix is prevention — reminders and
          one-tap check-ins make missed doses much less likely in the first
          place.
        </p>
      </ArticleSection>

      <ArticleSection id="questions" h="Questions between appointments">
        <p className={P}>
          Most questions on isotretinoin come up between visits: is this
          much dryness normal, can I have a drink at a wedding, what should
          I ask next time. Two things help. The first is other people on
          the same treatment. In the{" "}
          <Link href="/#community" className={A}>
            IsoLog community
          </Link>{" "}
          you can read experiences, ask a question, and answer a short
          daily question after you check in. There are{" "}
          <Link href="/accutane-community" className={A}>
            bigger Accutane communities
          </Link>{" "}
          too, such as Reddit.
        </p>
        <p className={P}>
          The second is{" "}
          <Link href="/#iso" className={A}>
            Iso
          </Link>
          , the AI assistant in the app. It answers with your recent dose
          and skin logs in view and can line up questions for your
          dermatologist. It is an AI, not a doctor, so treat what it says
          as preparation for the appointment, not a replacement for it.
        </p>
      </ArticleSection>

      {/* Personal note (E-E-A-T) */}
      <section id="personal-note" className="mt-20 scroll-mt-24 rounded-[28px] bg-white p-6 sm:p-10">
        <h2 className="text-balance text-2xl font-medium leading-snug tracking-tight text-ink sm:text-[30px]">
          A personal note: 6+ years on low-dose isotretinoin
        </h2>
        <p className={P}>
          I built IsoLog because I&apos;ve lived this. I&apos;ve been on
          isotretinoin since 2020. Early on, a dermatologist had me taking
          10&nbsp;mg once or twice a day, and my skin improved a lot — but
          every time I stopped, the acne eventually came back. I went
          through that cycle several times.
        </p>
        <p className={P}>
          I tried to stay clear without oral medication, mostly with
          topical adapalene, but it didn&apos;t work for me and I ended up
          with more scarring. So for the last few years I switched to a
          long-term, low-dose approach — my dermatologist now prescribes
          5&nbsp;mg capsules instead of 10&nbsp;mg.
        </p>
        <p className={P}>
          The biggest thing I&apos;ve learned is that you have to find the
          &quot;sweet spot&quot; for your own skin. Roughly how I think
          about it:
        </p>
        <ul className={UL}>
          <li>
            One capsule every 2 days and skin stays clear? Try stretching
            to every 3 days.
          </li>
          <li>Still clear? Try every 4 days.</li>
          <li>
            Acne comes back at every 4 days? Then every 3 days is probably
            your maintenance rhythm.
          </li>
        </ul>
        <p className={P}>
          After 6+ years, the two side effects I personally notice most
          are slower skin healing — marks and small scratches take longer
          to fade — and more facial redness, since my skin has grown more
          sensitive over time.
        </p>
        <p className="mt-4 rounded-xl bg-page px-5 py-4 text-sm leading-relaxed text-ink-2">
          This is my personal experience, not medical advice. Everyone
          responds differently — only adjust your dose together with your
          dermatologist.
        </p>
      </section>
    </ArticlePage>
  );
}
