import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { DEVELOPER_URL, SITE_URL, SUPPORT_EMAIL } from "@/lib/constants";
import { OG_BASE } from "@/lib/seo";

const TITLE = "About IsoLog and How Our Guides Are Written";
const DESCRIPTION =
  "Who makes IsoLog, why it exists, and the rules behind our isotretinoin guides: official sources only, no dosing advice, and visible update dates.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    ...OG_BASE,
    type: "website",
    url: `${SITE_URL}/about`,
    title: TITLE,
    description: DESCRIPTION,
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: TITLE,
      description: DESCRIPTION,
      url: `${SITE_URL}/about`,
      inLanguage: "en",
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "IsoLog",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      email: SUPPORT_EMAIL,
      publishingPrinciples: `${SITE_URL}/about#guides`,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
      ],
    },
  ],
};

const H2 = "text-2xl font-medium tracking-tight text-ink sm:text-3xl";
const P = "mt-4 leading-relaxed text-ink-2";
const A =
  "text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-5 pb-16 pt-10 sm:px-8 lg:pb-20 lg:pt-14">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-3">
            <Link href="/" className="transition-colors duration-150 hover:text-ink">
              Home
            </Link>
            <span className="px-1.5" aria-hidden>
              /
            </span>
            <span className="text-ink-2">About</span>
          </nav>
          <h1 className="mt-5 text-balance text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
            About IsoLog
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-2">
            IsoLog is an app for people taking isotretinoin, made by someone
            who has been on it since 2020.
          </p>

          <div className="mt-12 space-y-12">
            <section>
              <h2 className={H2}>Who makes it</h2>
              <p className={P}>
                IsoLog comes from{" "}
                <a href={DEVELOPER_URL} target="_blank" rel="noopener noreferrer" className={A}>
                  Hyson Works
                </a>
                . The maker has taken low-dose isotretinoin for years and built
                the app out of that experience. You can read{" "}
                <Link href="/accutane-tracker#personal-note" className={A}>
                  that story in the tracker guide
                </Link>
                .
              </p>
            </section>

            <section id="guides" className="scroll-mt-16">
              <h2 className={H2}>How the guides are written</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink-2 marker:text-ink-3">
                <li>
                  Medical statements come from official health services,
                  regulators, professional bodies and peer-reviewed papers. Each
                  guide lists the ones it uses.
                </li>
                <li>
                  We describe what those sources say. We do not tell you what
                  dose to take. That is for your prescriber.
                </li>
                <li>
                  Every guide shows the date it was last updated, and we change
                  it when the content changes.
                </li>
                <li>
                  The guides are not reviewed by a doctor. Treat them as
                  background reading, not medical advice.
                </li>
                <li>
                  Each guide ends with a part about IsoLog, because we make it.
                </li>
                <li>
                  The photos in the guides are AI-generated illustrations. They
                  do not show real patients or real products.
                </li>
              </ul>
              <p className={P}>
                <Link href="/guides" className={A}>
                  Browse all isotretinoin guides
                </Link>
              </p>
            </section>

            <section>
              <h2 className={H2}>Corrections and contact</h2>
              <p className={P}>
                If something is wrong or out of date, write to{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className={A}>
                  {SUPPORT_EMAIL}
                </a>
                . How the app handles your data is in the{" "}
                <Link href="/privacy" className={A}>
                  privacy policy
                </Link>
                .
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
