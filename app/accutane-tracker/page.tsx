import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StoreBadges from "@/components/StoreBadges";
import Reveal from "@/components/Reveal";
import KeepReading from "@/components/guides/KeepReading";
import DataTable from "@/components/guides/DataTable";
import { formatGuideDate, getGuide } from "@/content/guides";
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
]
  .map(getGuide)
  .filter((g) => g !== undefined);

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

// Shared text styles (no typography plugin — mirror LegalLayout's prose look).
const H2 = "text-2xl font-medium tracking-tight text-ink sm:text-3xl";
const P = "mt-4 leading-relaxed text-ink-2";
const A =
  "text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink";
const UL = "mt-4 space-y-2 pl-5 list-disc marker:text-ink-3 text-ink-2";

export default function AccutaneTrackerPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-line">
          <div className="mx-auto max-w-3xl px-5 sm:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
            <nav
              aria-label="Breadcrumb"
              className="text-sm font-medium text-ink-3"
            >
              <Link href="/" className="transition hover:text-brand-dark">
                Home
              </Link>
              <span className="px-1.5" aria-hidden>
                /
              </span>
              <Link href="/guides" className="transition hover:text-brand-dark">
                Guides
              </Link>
              <span className="px-1.5" aria-hidden>
                /
              </span>
              <span className="text-ink-2">Accutane Tracker</span>
            </nav>
            <h1 className="mt-5 text-balance text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
              The Accutane tracker guide: stay on course from day one
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-2">
              An Accutane (isotretinoin) course runs for months, and the
              results depend on taking it consistently. This guide covers what
              an accutane tracker does, why your cumulative dose matters, and
              how to keep doses, reminders, side effects, and alcohol all in one
              place.
            </p>
            <p className="mt-6 text-sm text-ink-3">
              By the{" "}
              <Link href="/about" className={A}>
                maker of IsoLog
              </Link>
              . Last updated{" "}
              <time dateTime={MODIFIED}>{formatGuideDate(MODIFIED)}</time>
            </p>
          </div>
        </section>

        {/* Body */}
        <article className="mx-auto max-w-3xl px-5 sm:px-8 py-16 lg:py-20">
          <Reveal>
            <h2 className={H2}>What is an Accutane tracker?</h2>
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
          </Reveal>

          <Reveal className="mt-12">
            <h2 id="compare" className={`${H2} scroll-mt-20`}>
              What is the best way to track Accutane?
            </h2>
            <p className={P}>
              The one you will still be using in month five. If you only need
              a nudge to take a capsule, a general reminder is enough. If you
              also want the running total and your side effects in one place, a
              tracker made for isotretinoin saves the most work. We make
              IsoLog, so weigh this table with that in mind.
            </p>
            <DataTable {...COMPARISON} />
            <p className={P}>
              Choosing between isotretinoin apps? We wrote an{" "}
              <Link href="/isolog-vs-cleyra" className={A}>
                honest comparison of IsoLog and Cleyra
              </Link>
              , including where Cleyra is the better choice.
            </p>
          </Reveal>

          <Reveal className="mt-12">
            <h2 className={H2}>Cumulative dose, explained</h2>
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
          </Reveal>

          <Reveal className="mt-12">
            <h2 className={H2}>Tracking daily doses &amp; reminders</h2>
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
          </Reveal>

          <Reveal className="mt-12">
            <h2 className={H2}>Logging side effects, skin, and alcohol</h2>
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
          </Reveal>

          <Reveal className="mt-12">
            <h2 className={H2}>What if I miss a dose?</h2>
            <p className={P}>
              In general, don&apos;t take a double dose to catch up. Take your
              next scheduled dose as usual, and ask your healthcare provider if
              you&apos;re unsure. The best fix is prevention — reminders and
              one-tap check-ins make missed doses much less likely in the first
              place.
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <h2 className={H2}>Questions between appointments</h2>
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
          </Reveal>
        </article>

        {/* Personal note (E-E-A-T) */}
        <section
          id="personal-note"
          className="scroll-mt-16 border-y border-line bg-white"
        >
          <div className="mx-auto max-w-3xl px-5 sm:px-8 py-16 lg:py-20">
            <Reveal>
              <h2 className={H2}>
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
              <p className="mt-4 rounded-xl border border-line bg-page px-4 py-3 text-sm leading-relaxed text-ink-2">
                This is my personal experience, not medical advice. Everyone
                responds differently — only adjust your dose together with your
                dermatologist.
              </p>
            </Reveal>
          </div>
        </section>

        <KeepReading guides={NEXT_GUIDES} title="Go deeper" plain />

        {/* Product tie-in + CTA */}
        <section className="mx-auto max-w-3xl px-5 sm:px-8 py-16 text-center lg:py-20">
          <Reveal className="flex flex-col items-center gap-6">
            <h2 className={H2}>How IsoLog helps</h2>
            <p className="max-w-xl leading-relaxed text-ink-2">
              IsoLog turns all of this into a few taps: log each dose, get
              reminded before you forget, watch your cumulative dose add up,
              and keep a skin and alcohol diary. It also has a community of
              people on isotretinoin and Iso, an AI assistant that knows your
              logs.
            </p>
            <StoreBadges className="justify-center" />
            <p className="text-sm text-ink-3">Free to download on iOS and Android</p>
          </Reveal>
        </section>

        {/* Disclaimer */}
        <section className="border-t border-line">
          <p className="mx-auto max-w-3xl px-5 sm:px-8 py-8 text-center text-sm leading-relaxed text-ink-3">
            This page is general information only, not medical advice. Always
            consult your dermatologist about your treatment and dose.
          </p>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
    </>
  );
}
