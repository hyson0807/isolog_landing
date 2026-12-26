import Link from "next/link";
import ArticlePage, {
  ARTICLE_A as A,
  ARTICLE_P as P,
  ARTICLE_UL as UL,
  ArticleSection,
  articleMetadata,
  type ArticleInfo,
} from "@/components/ArticlePage";
import DataTable from "@/components/guides/DataTable";
import { STORE_STATS } from "@/lib/constants";
import { PAGE_UPDATED } from "@/lib/seo";

// Every Cleyra fact here was read from its public App Store listing (US),
// cleyra.skin and its privacy policy on CHECKED. Re-read all three before
// changing CHECKED, and leave out anything they do not say.
const CHECKED = "December 26, 2026";

const INFO: ArticleInfo = {
  path: "/isolog-vs-cleyra",
  title: "IsoLog vs Cleyra: Accutane Tracker Apps Compared",
  description:
    "An honest comparison of two Accutane (isotretinoin) tracker apps, from the maker of one: photos, symptoms, privacy, Android, community and price.",
  h1: "IsoLog vs Cleyra: which Accutane tracker fits you?",
  crumb: "IsoLog vs Cleyra",
  published: "2026-12-26",
  updated: PAGE_UPDATED.versusCleyra,
};

export const metadata = articleMetadata(INFO);

const { appStoreUS } = STORE_STATS;

const COMPARISON = {
  caption: `From public listings and policies, checked ${CHECKED}`,
  head: ["Feature", "Cleyra", "IsoLog"],
  rows: [
    ["Phones", "iPhone only", "iPhone and Android"],
    ["Dose log and reminders", "Yes", "Yes"],
    ["Cumulative dose", "Yes", "Yes"],
    [
      "Symptoms you can rate",
      "Dryness, joint discomfort, energy, mood and acne severity",
      "Dryness and breakouts, plus a free-text note",
    ],
    ["Progress photos", "Yes, with side-by-side compare and progress videos", "No photo diary"],
    ["Skincare routines", "Morning and evening", "No"],
    ["Drinking days", "Not mentioned", "Yes, with an alert around planned drinks"],
    ["Community", "Not mentioned", "Yes, with a daily question"],
    ["AI assistant", "Not mentioned", "Iso, 3 questions a day free"],
    [
      "Where your records live",
      "On your phone only. No account, no cloud",
      "On your phone by default. On our servers if you turn on Pro sync",
    ],
    [
      "Moving to a new phone",
      "Through your own device backup",
      "Backup and sync with Pro",
    ],
    ["Languages", "English", "English, Korean, German and Chinese"],
    [
      "US App Store rating",
      "4.8 from 37 ratings",
      `${appStoreUS.rating} from ${appStoreUS.count} ratings`,
    ],
    [
      "Paid plans (US)",
      "Weekly $4.99, monthly $4.99 or $9.99, yearly $29.99, lifetime $9.99 or $29.99",
      "6 months $9.99, lifetime $19.99",
    ],
  ],
};

export default function IsoLogVsCleyraPage() {
  return (
    <ArticlePage
      info={INFO}
      lede="Pick Cleyra if you have an iPhone and want progress photos, more symptoms to rate and records that never leave your phone. Pick IsoLog if you use Android, track drinking days, or want a community and an AI assistant next to your dose log. Both track doses and your cumulative total."
      next={[
        "accutane-cumulative-dose-calculator",
        "how-to-track-accutane-side-effects",
        "missed-accutane-dose",
      ]}
      cta={{
        h: "Try IsoLog",
        p: "Log a few doses and see if it suits you. No account is needed to start.",
      }}
    >
      <ArticleSection id="compare" h="Side by side">
        <p className={P}>
          We make IsoLog, so we are not neutral. For Cleyra we used its{" "}
          <a href="https://apps.apple.com/us/app/id6760276649" target="_blank" rel="noopener noreferrer" className={A}>
            App Store listing
          </a>
          ,{" "}
          <a href="https://cleyra.skin" target="_blank" rel="noopener noreferrer" className={A}>
            website
          </a>{" "}
          and{" "}
          <a href="https://cleyra.skin/privacy" target="_blank" rel="noopener noreferrer" className={A}>
            privacy policy
          </a>
          . We have not tested the app itself. &quot;Not mentioned&quot; means
          we did not find it in those three places.
        </p>
        <DataTable {...COMPARISON} />
        <p className="mt-4 text-sm leading-relaxed text-ink-3">
          Cleyra&apos;s listing shows two prices for its monthly and lifetime
          plans. The one you are offered may differ.
        </p>
      </ArticleSection>

      <ArticleSection h="Where Cleyra is the better choice">
        <ul className={UL}>
          <li>
            <strong className="font-medium text-ink">Photos.</strong> Slow
            changes are easier to see in pictures, and Cleyra is built around
            them. IsoLog has no photo diary.
          </li>
          <li>
            <strong className="font-medium text-ink">Symptoms.</strong> It
            rates joint discomfort, energy and mood. In IsoLog those go in a
            note, so you will not get a chart of them.
          </li>
          <li>
            <strong className="font-medium text-ink">Privacy.</strong> Its
            policy says health data stays on the device and is never sent
            anywhere. IsoLog also keeps your log on your phone by default, but
            it has features that use our servers: sync, the community and Iso.
            The free version of IsoLog also shows ads.
          </li>
        </ul>
      </ArticleSection>

      <ArticleSection h="Where IsoLog is the better choice">
        <ul className={UL}>
          <li>
            <strong className="font-medium text-ink">Android.</strong>{" "}
            Cleyra&apos;s listing is for iPhone only.
          </li>
          <li>
            <strong className="font-medium text-ink">Drinking days.</strong>{" "}
            Add a planned night out and IsoLog flags the four days before and
            after it. Here is{" "}
            <Link href="/guides/accutane-and-alcohol" className={A}>
              why alcohol matters on isotretinoin
            </Link>
            .
          </li>
          <li>
            <strong className="font-medium text-ink">Other people.</strong>{" "}
            There is a community in the app. It is small, and we compare it
            with Reddit and others on the{" "}
            <Link href="/accutane-community" className={A}>
              Accutane community page
            </Link>
            .
          </li>
          <li>
            <strong className="font-medium text-ink">Questions.</strong> Iso
            answers with your recent dose and skin logs in view. It is an AI,
            not a doctor, and it never sets your dose.
          </li>
          <li>
            <strong className="font-medium text-ink">Low-dose schedules.</strong>{" "}
            You can set daily, every other day, every third day or weekly, and
            reminders follow your dose days.
          </li>
        </ul>
      </ArticleSection>

      <ArticleSection h="Do you need either one?">
        <p className={P}>
          Maybe not. If all you want is a nudge to take a capsule, the reminder
          app already on your phone will do. The{" "}
          <Link href="/accutane-tracker#compare" className={A}>
            tracker guide
          </Link>{" "}
          compares notes, spreadsheets and general pill reminders.
        </p>
      </ArticleSection>

      <ArticleSection h="Spotted a mistake?">
        <p className={P}>
          Apps change. If something here is out of date, including anything
          about Cleyra, tell us through the{" "}
          <Link href="/about" className={A}>
            contact on the about page
          </Link>{" "}
          and we will fix it. Cleyra is a product of Cleyra, Inc., which has no
          connection to IsoLog.
        </p>
      </ArticleSection>
    </ArticlePage>
  );
}
