import Reveal from "@/components/Reveal";

const FREE = [
  "Daily check-in and dose reminders",
  "Month calendar, skin log and drinking alerts",
  "Your running treatment total",
  "Community and the daily question",
  "Curated articles",
  "Iso, 3 questions a day",
];

const PRO = [
  "No ads",
  "Dose and skin trend charts",
  "Iso, 30 questions a day",
  "Home screen widgets on iPhone",
  "Backup and sync across devices",
];

function Check() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-1 size-[18px] shrink-0 text-brand-ink"
      aria-hidden
    >
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </svg>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 leading-relaxed text-ink">
          <Check />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Plans() {
  return (
    <section id="pricing" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-2xl text-balance text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Free for the whole course, Pro if you want more
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-7 text-ink-2">
            Everything you need to track a course is free.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-7">
            <article className="h-full rounded-3xl border border-line bg-white p-6 md:p-8">
              <h3 className="text-xl font-medium text-ink">Free</h3>
              <p className="mt-1 text-ink-2">No account needed to start</p>
              <List items={FREE} />
            </article>
          </Reveal>
          <Reveal delay={60} className="md:col-span-5">
            <article className="h-full rounded-3xl bg-brand-tint p-6 md:p-8">
              <h3 className="text-xl font-medium text-ink">IsoLog Pro</h3>
              <p className="mt-1 text-ink-2">
                A 6-month plan or a one-time lifetime purchase
              </p>
              <List items={PRO} />
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
