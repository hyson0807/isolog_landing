import Link from "next/link";
import Reveal from "@/components/Reveal";
import Phone from "./Phone";

const LINK =
  "text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink";

const DETAILS = [
  {
    title: "Reminders that follow your schedule",
    body: "Daily, every other day, every third day or weekly. The dose reminder only goes off on the days you take a pill.",
  },
  {
    title: "A skin log next to every dose",
    body: "Note breakouts and dryness when you check in, then see how both have moved over your course.",
  },
  {
    title: "Drinking plans, flagged early",
    body: "Add a night out and IsoLog warns you about doses in the four days before and after it.",
  },
];

function ScreenCard({
  title,
  body,
  src,
  alt,
  className = "",
}: {
  title: string;
  body: string;
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <article
      className={`relative h-[480px] overflow-hidden rounded-3xl border border-line bg-white md:h-[520px] ${className}`}
    >
      <div className="p-6 md:p-8">
        <h3 className="text-xl font-medium text-ink">{title}</h3>
        <p className="mt-2 max-w-md leading-relaxed text-ink-2">{body}</p>
      </div>
      <Phone
        src={src}
        alt={alt}
        sizes="280px"
        className="absolute left-1/2 top-44 w-[248px] -translate-x-1/2 md:top-[11.5rem] md:w-[280px]"
      />
    </article>
  );
}

export default function Tracking() {
  return (
    <section id="tracking" className="scroll-mt-16 py-16 md:py-24">
      {/* Google still lists the old #features and #progress links. */}
      <span id="features" aria-hidden />
      <span id="progress" aria-hidden />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-2xl text-balance text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            One tap a day, and the record keeps itself
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-7 text-ink-2">
            Set your isotretinoin dose and schedule once. After that a
            check-in takes a second, and IsoLog does the adding up.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-7">
            <ScreenCard
              title="Cumulative dose, with a goal"
              body="Every check-in adds to your running total. Set a target in milligrams and see how far along you are."
              src="/app/dosage.jpg"
              alt="IsoLog tracking screen: 2,160 mg total dosage on a three-month chart, 36% of a 6,000 mg goal"
            />
          </Reveal>
          <Reveal delay={60} className="md:col-span-5">
            <ScreenCard
              title="Your whole month of doses"
              body="Taken days, upcoming days and drinking plans on one calendar. Tap a past day to fix it."
              src="/app/calendar.jpg"
              alt="IsoLog calendar for December 2026 with taken days in green, scheduled days in orange and a drinking plan on the 25th"
            />
          </Reveal>
        </div>

        <Reveal>
          <dl className="mt-10 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-6">
            {DETAILS.map((d) => (
              <div key={d.title} className="border-t border-line pt-5">
                <dt className="text-lg font-medium text-ink">{d.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink-2">{d.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-ink-2">
            Want the number first?{" "}
            <Link href="/guides/accutane-cumulative-dose-calculator" className={LINK}>
              Try the Accutane cumulative dose calculator
            </Link>
            . New to tracking a course?{" "}
            <Link href="/accutane-tracker" className={LINK}>
              Read the Accutane tracker guide
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
