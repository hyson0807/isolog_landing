import type { Metadata } from "next";
import Link from "next/link";
import FaqList from "@/components/FaqList";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Plans from "@/components/Plans";
import { FAQ_GROUPS, GUIDE_QUESTIONS } from "@/content/faq";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/constants";
import { OG_BASE } from "@/lib/seo";

const TITLE = "IsoLog FAQ: Using the App, Pro and Your Data";
const DESCRIPTION =
  "Answers about the IsoLog app: schedules and reminders, what is free, how to cancel or restore Pro, changing phones, and who can see your records.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/faq" },
  openGraph: {
    ...OG_BASE,
    type: "website",
    url: `${SITE_URL}/faq`,
    title: TITLE,
    description: DESCRIPTION,
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
      ],
    },
  ],
};

const H2 = "text-2xl font-semibold tracking-tight text-ink";
const A =
  "text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink";

export default function FaqPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24 lg:pt-14">
          <h1 className="max-w-3xl text-balance text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
            About the IsoLog app. If yours is not here, email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className={A}>
              {SUPPORT_EMAIL}
            </a>
            .
          </p>

          <div className="mt-12 space-y-14">
            {FAQ_GROUPS.map((group) => (
              <section key={group.id} id={group.id} className="scroll-mt-20">
                <h2 className={H2}>{group.h}</h2>
                <div className="mt-5 space-y-6">
                  {group.id === "price-and-pro" && <Plans />}
                  <FaqList items={group.items} />
                </div>
              </section>
            ))}

            <section>
              <h2 className={H2}>Questions about the medicine</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink-2">
                These need more than a short answer, so each has its own guide
                with sources.
              </p>
              <ul className="mt-5 border-b border-line">
                {GUIDE_QUESTIONS.map(({ q, slug }) => (
                  <li key={slug} className="border-t border-line">
                    <Link
                      href={`/guides/${slug}`}
                      className="group flex min-h-16 items-center justify-between gap-6 py-4 text-lg font-medium text-ink"
                    >
                      {q}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-5 shrink-0 text-ink-3 transition-colors duration-150 group-hover:text-ink"
                        aria-hidden
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6">
                <Link href="/guides" className={A}>
                  All isotretinoin guides
                </Link>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
    </>
  );
}
