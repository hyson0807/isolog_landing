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
import { PAGE_UPDATED } from "@/lib/seo";

const INFO: ArticleInfo = {
  path: "/accutane-community",
  title: "Accutane Community: Where to Talk to Others on It",
  description:
    "Where people on Accutane (isotretinoin) talk to each other: Reddit, forums, support groups and the IsoLog app community, with the downsides of each.",
  h1: "Where to find an Accutane community",
  crumb: "Accutane community",
  published: "2026-12-26",
  updated: PAGE_UPDATED.community,
};

export const metadata = articleMetadata(INFO);

const PLACES = {
  caption: "Places to talk about isotretinoin",
  head: ["Place", "Good for", "Keep in mind"],
  rows: [
    [
      "Reddit: r/Accutane",
      "Volume. Most questions have been asked before, so searching often beats posting.",
      "You need an account to post, and its rules tell members not to ask for medical advice.",
    ],
    [
      "Acne.org forums",
      "Long personal logs that follow one person through a whole course.",
      "Many threads are years old, so rules and advice in them may be out of date.",
    ],
    [
      "Drugs.com support group",
      "Short questions and answers about the medicine.",
      "A small, quiet group. Expect to read more than you chat.",
    ],
    [
      "IsoLog app community",
      "A daily question, reading without an account, and translation between four languages.",
      "Much smaller than Reddit, and you need the app. We make it.",
    ],
  ],
};

export default function AccutaneCommunityPage() {
  return (
    <ArticlePage
      info={INFO}
      summary="Reddit, forums, support groups and the IsoLog community compared."
      cover={{
        photo: "community-cover",
        alt: "Four friends sitting on a wall, looking at a city at sunset",
        text: "You are not\ndoing this alone",
      }}
      lede="The best-known Accutane community is r/Accutane on Reddit. Acne.org has older forums full of personal logs, Drugs.com has a small support group, and IsoLog has a community inside its tracker app. Which one suits you depends on whether you want answers, company or a diary to follow."
      next={["how-to-track-accutane-side-effects", "accutane-purge", "accutane-dry-lips"]}
      toc={[
        { id: "compare", label: "Forums and support groups compared" },
        { id: "isolog", label: "What the IsoLog community is like" },
        { id: "stories", label: "Reading other people's stories" },
        { id: "doctor", label: "When to call your doctor" },
      ]}
      app={{
        h: "Read the IsoLog community",
        screen: "community",
        text: "Download the app and open the Community tab. You can read everything without an account, and post as a guest when you have something to say.",
      }}
    >
      <ArticleSection id="compare" h="Accutane forums and support groups compared">
        <p className={P}>
          We make IsoLog, so weigh the last row with that in mind. If you only
          want the largest crowd, start with Reddit.
        </p>
        <DataTable {...PLACES} />
        <p className={P}>
          Links:{" "}
          <a href="https://www.reddit.com/r/Accutane/" target="_blank" rel="noopener noreferrer" className={A}>
            r/Accutane
          </a>
          ,{" "}
          <a href="https://www.acne.org/forums" target="_blank" rel="noopener noreferrer" className={A}>
            Acne.org forums
          </a>
          ,{" "}
          <a href="https://www.drugs.com/answers/support-group/accutane/" target="_blank" rel="noopener noreferrer" className={A}>
            Drugs.com Accutane support group
          </a>
          .
        </p>
      </ArticleSection>

      <ArticleSection id="isolog" h="What the IsoLog community is like">
        <p className={P}>
          It sits in its own tab in the app, next to your dose log. After you
          log your skin, you get one short question about life on isotretinoin
          and can see how other people answered.
        </p>
        <ul className={UL}>
          <li>Boards for experiences and questions, with photos if you want them.</li>
          <li>Read without an account. Post as a guest, with no email or name.</li>
          <li>Translate posts and comments between English, Korean, German and Chinese.</li>
          <li>Report any post or comment, and block any user.</li>
        </ul>
        <p className={P}>
          Two things to know before you join. It is a young community, so a
          question can take longer to get an answer than on Reddit. And the
          IsoLog team posts there too, with some of those posts written with
          the help of AI. The{" "}
          <Link href="/terms" className={A}>
            terms
          </Link>{" "}
          say so as well.
        </p>
      </ArticleSection>

      <ArticleSection id="stories" h="How to read other people's Accutane stories">
        <ul className={UL}>
          <li>
            People post more when things go badly. A quiet, ordinary course
            rarely becomes a thread.
          </li>
          <li>
            Doses and body weights differ. Someone else&apos;s month three says
            little about yours, and their dose is not a suggestion.
          </li>
          <li>
            Check the date and the country. In the US, the{" "}
            <Link href="/guides/ipledge-program" className={A}>
              iPLEDGE rules changed in November 2026
            </Link>
            , so older posts describe steps that no longer apply.
          </li>
          <li>
            Leave out your full name, your clinic and anything else that
            identifies you.
          </li>
        </ul>
      </ArticleSection>

      <ArticleSection id="doctor" h="When to call your doctor instead">
        <p className={P}>
          A community is good for lip balm tips and for company. It is the
          wrong place for headaches, blurred vision, stomach pain or a
          change in mood. Those need a call right away, and here is{" "}
          <Link href="/guides/how-to-track-accutane-side-effects" className={A}>
            the list of symptoms that should not wait
          </Link>
          .
        </p>
      </ArticleSection>
    </ArticlePage>
  );
}
