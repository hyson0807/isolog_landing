import type { Metadata } from "next";
import Header from "@/components/Header";
import Course from "@/components/landing/Course";
import Finale from "@/components/landing/Finale";
import Gallery from "@/components/landing/Gallery";
import GuideRail from "@/components/landing/GuideRail";
import Hero from "@/components/landing/Hero";
import Iso from "@/components/landing/Iso";
import LandingMotion from "@/components/landing/LandingMotion";
import Night from "@/components/landing/Night";
import { GUIDES } from "@/content/guides";
import {
  APP_STORE_URL,
  DEVELOPER_URL,
  PLAY_STORE_URL,
  SITE_DESCRIPTION,
  SITE_URL,
  SUPPORT_EMAIL,
} from "@/lib/constants";
import "@/components/landing/landing.css";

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

// Six guides on the home page, so new ones surface without touching this file.
// Reorder GUIDES to change what shows here.
const HOME_GUIDES = GUIDES.slice(0, 6).map((g) => ({
  slug: g.slug,
  title: g.h1,
  summary: g.summary,
  photo: g.cover.photo,
}));

export default function Home() {
  return (
    <>
      <Header />
      <div id="landing">
        {/* Without the script the scenes would stay hidden. */}
        <noscript>
          <style>{`#landing .course{height:100svh}#landing :is(.note,.week,.chat .me,.chat .ai,.nstage h2,.nstage .sub){opacity:1;transform:none}#landing .night{height:100svh}#landing :is(.night,.iso){background:#121626}`}</style>
        </noscript>
        <div className="dark" data-m="dark" aria-hidden />
        <main>
          <Hero />
          <Course />
          <Night />
          <Iso />
          <Gallery />
          <GuideRail guides={HOME_GUIDES} total={GUIDES.length} />
        </main>
        <Finale />
      </div>
      <LandingMotion />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
    </>
  );
}
