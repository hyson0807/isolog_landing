import type { Metadata } from "next";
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
import FinalCta from "@/components/landing/FinalCta";
import {
  APP_STORE_URL,
  DEVELOPER_URL,
  PLAY_STORE_URL,
  SITE_URL,
} from "@/lib/constants";

// Title, description, and openGraph intentionally fall through to the root
// layout's defaults — only the canonical is page-specific.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const FAQ_ITEMS = [
  {
    question:
      "Does IsoLog work with Accutane, Roaccutane, Isotinon, and other brands?",
    answer:
      "Yes. Accutane, Roaccutane, Isotinon, Claravis, and Absorica are all brand names for the same active ingredient: isotretinoin. IsoLog tracks any isotretinoin course regardless of the brand or generic you take — just set your dose per pill and start logging.",
  },
  {
    question: "Why is isotretinoin prescribed for acne and oily skin?",
    answer:
      "Isotretinoin shrinks the skin's sebaceous glands and reduces sebum (oil) production, which is why dermatologists prescribe it for severe or stubborn acne that hasn't responded to other acne medication. Less oil means fewer clogged pores and breakouts. IsoLog's skin diary helps you see how dryness and oiliness change over your course.",
  },
  {
    question: "What is a cumulative dose in isotretinoin treatment?",
    answer:
      "Your cumulative dose is the total amount of isotretinoin you take over your whole course, usually measured in milligrams. Dermatologists often set a target based on body weight, so keeping track of the running total matters. IsoLog adds up every dose you log automatically, so you always know where you stand. Ask your dermatologist what target is right for you.",
  },
  {
    question: "Can I drink alcohol while taking isotretinoin?",
    answer:
      "Isotretinoin is processed by the liver, and so is alcohol. That's why many dermatologists recommend limiting or avoiding drinking during treatment and monitor it with blood tests. Always follow your doctor's guidance. If you do drink, IsoLog lets you log drinking days and warns you when they fall close to a dose.",
  },
  {
    question: "What should I do if I miss a dose of isotretinoin?",
    answer:
      "In general, don't take a double dose to catch up. Take your next scheduled dose as usual, and ask your healthcare provider if you're unsure. The best fix is prevention: IsoLog's reminders and one-tap daily check-ins make missed doses much less likely.",
  },
];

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
      "@type": "MobileApplication",
      "@id": `${SITE_URL}/#app`,
      name: "IsoLog",
      // Matches the App Store / Play Store listing name.
      alternateName: "Accutane Tracking - IsoLog",
      operatingSystem: "iOS, Android",
      applicationCategory: "HealthApplication",
      description:
        "Isotretinoin (Accutane) tracker for acne treatment. Log daily doses, get reminders, track your cumulative dose and skin, join a community of people on the same treatment, and ask Iso, an AI assistant that knows your logs.",
      url: SITE_URL,
      installUrl: APP_STORE_URL,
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
      publisher: { "@id": `${SITE_URL}/#organization` },
      about: { "@id": `${SITE_URL}/#app` },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-6">
        <Reveal className="md:col-span-4">
          <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Questions about isotretinoin
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-3">
            General information only, not medical advice. Always consult your
            dermatologist.
          </p>
        </Reveal>
        <Reveal className="md:col-span-8">
          <div className="border-b border-line">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="group border-t border-line">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className="size-5 shrink-0 text-ink-3 transition-[transform,color] duration-200 group-hover:text-ink group-open:rotate-45"
                    aria-hidden
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="max-w-2xl animate-open pb-6 leading-relaxed text-ink-2">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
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
