import Link from "next/link";
import Reveal from "@/components/Reveal";
import { STORE_STATS } from "@/lib/constants";

const STATS = [
  {
    value: STORE_STATS.appStoreUS.rating,
    label: "App Store rating in the United States",
    note: `${STORE_STATS.appStoreUS.count} ratings`,
  },
  {
    value: STORE_STATS.appStoreKR.rating,
    label: "App Store rating in South Korea",
    note: `${STORE_STATS.appStoreKR.count} ratings`,
  },
  {
    value: STORE_STATS.playDownloads,
    label: "Downloads on Google Play",
    note: "",
  },
];

// Written App Store reviews, translated from Korean.
const REVIEWS = [
  "I'm really forgetful, so this app is a lifesaver. It's so easy to use, I love it.",
  "The reminders are great. I've been using it happily.",
];

export default function Proof() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-2xl text-balance text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Small, new, and already part of people&apos;s routines
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-7 text-ink-2">
            IsoLog is built by someone who has been on isotretinoin since
            2020.{" "}
            <Link
              href="/accutane-tracker#personal-note"
              className="text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink"
            >
              Read the story behind it
            </Link>
          </p>
          <dl className="mt-10 grid gap-8 sm:grid-cols-3 md:mt-12 md:gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="border-t border-line pt-5">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-5xl font-medium tabular-nums tracking-[-0.03em] text-ink md:text-6xl">
                    {s.value}
                  </span>
                  <span className="mt-3 block text-ink-2">{s.label}</span>
                  {s.note && (
                    <span className="mt-1 block text-sm text-ink-3">{s.note}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
          {REVIEWS.map((text, i) => (
            <Reveal key={text} delay={i * 60}>
              <figure className="flex h-full flex-col justify-between gap-8 rounded-3xl border border-line bg-white p-6 md:p-8">
                <blockquote className="text-xl leading-snug text-ink md:text-2xl">
                  “{text}”
                </blockquote>
                <figcaption className="text-sm text-ink-3">
                  App Store review, South Korea. Translated from Korean
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
