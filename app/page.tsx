import type { Metadata } from "next";
import Link from "next/link";
import FaqList from "@/components/FaqList";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Hero from "@/components/landing/Hero";
import Tracking from "@/components/landing/Tracking";
import Community from "@/components/landing/Community";
import Iso from "@/components/landing/Iso";
import More from "@/components/landing/More";
import Proof from "@/components/landing/Proof";
import Plans from "@/components/landing/Plans";
import GuideLinks from "@/components/landing/GuideLinks";
import FinalCta from "@/components/landing/FinalCta";
import { HOME_FAQ } from "@/content/faq";
import {
  APP_STORE_URL,
  DEVELOPER_URL,
  PLAY_STORE_URL,
  SITE_DESCRIPTION,
  SITE_URL,
  SUPPORT_EMAIL,
} from "@/lib/constants";

// Title, description, and openGraph intentionally fall through to the root
// layout's defaults — only the canonical is page-specific.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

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
      email: SUPPORT_EMAIL,
      sameAs: [APP_STORE_URL, PLAY_STORE_URL, DEVELOPER_URL],
    },
    {
      "@type": "MobileApplication",
      "@id": `${SITE_URL}/#app`,
      name: "IsoLog",
      // Matches the App Store / Play Store listing name.
      alternateName: "Accutane Tracking - IsoLog",
      operatingSystem: "iOS 15.1 or later, Android",
      applicationCategory: "HealthApplication",
      applicationSubCategory: "Medication tracker",
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      image: `${SITE_URL}/og.png`,
      screenshot: ["home", "dosage", "calendar", "community", "counselor"].map(
        (name) => `${SITE_URL}/app/${name}.jpg`,
      ),
      featureList: [
        "Daily dose check-in",
        "Dose reminders for daily, every-other-day and weekly schedules",
        "Cumulative dose total and goal",
        "Month calendar of doses",
        "Skin log for breakouts and dryness",
        "Drinking plan alerts",
        "Community with a daily question",
        "Iso, an AI assistant that reads your logs",
        "Curated isotretinoin articles",
      ],
      inLanguage: ["en", "ko", "de", "zh-Hant"],
      installUrl: APP_STORE_URL,
      downloadUrl: [APP_STORE_URL, PLAY_STORE_URL],
      sameAs: [APP_STORE_URL, PLAY_STORE_URL],
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "IsoLog",
      alternateName: "Iso Log",
      url: SITE_URL,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
      about: { "@id": `${SITE_URL}/#app` },
    },
  ],
};

function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-6">
        <Reveal className="md:col-span-4">
          <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Before you download
          </h2>
          <p className="mt-6">
            <Link
              href="/faq"
              className="text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink"
            >
              See all questions
            </Link>
          </p>
        </Reveal>
        <Reveal className="md:col-span-8">
          <FaqList items={HOME_FAQ} />
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Tracking />
        <Community />
        <Iso />
        <Proof />
        <More />
        <Plans />
        <GuideLinks />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
    </>
  );
}
