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

const A =
  "text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink";

// Title on the left, answers on the right. The title stays in view while its
// answers scroll.
function Group({
  id,
  title,
  note,
  children,
}: {
  id?: string;
  title: string;
  note?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="grid scroll-mt-20 gap-x-5 gap-y-6 lg:grid-cols-[1fr_2fr]">
      <div className="self-start lg:sticky lg:top-24">
        <h2 className="text-2xl font-medium tracking-tight text-ink lg:text-[28px]">{title}</h2>
        {note && <p className="mt-3 max-w-sm leading-relaxed text-ink-2">{note}</p>}
      </div>
      <div className="min-w-0 space-y-8">{children}</div>
    </section>
  );
}

export default function FaqPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="wide pb-20 pt-10 lg:pb-32 lg:pt-20">
          <h1 className="page-title text-ink">Frequently asked questions</h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">
            About the IsoLog app. If yours is not here, email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className={A}>
              {SUPPORT_EMAIL}
            </a>
            .
          </p>

          <div className="mt-14 space-y-20 lg:mt-24 lg:space-y-32">
            {FAQ_GROUPS.map((group) => (
              <Group key={group.id} id={group.id} title={group.h}>
                {group.id === "price-and-pro" && <Plans />}
                <FaqList items={group.items} />
              </Group>
            ))}

            <Group
              title="Questions about the medicine"
              note={
                <>
                  These need more than a short answer, so each has its own{" "}
                  <Link href="/guides" className={A}>
                    guide
                  </Link>{" "}
                  with sources.
                </>
              }
            >
              <ul className="border-b border-line">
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
            </Group>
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
