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

/** Free and Pro side by side, on /faq. */
export default function Plans() {
  return (
    <div id="plans" className="grid scroll-mt-20 gap-4 md:grid-cols-12 md:gap-6">
      <article className="rounded-3xl border border-line bg-white p-6 md:col-span-7 md:p-8">
        <h3 className="text-xl font-medium text-ink">Free</h3>
        <p className="mt-1 text-ink-2">No account needed to start</p>
        <List items={FREE} />
      </article>
      <article className="rounded-3xl bg-brand-tint p-6 md:col-span-5 md:p-8">
        <h3 className="text-xl font-medium text-ink">IsoLog Pro</h3>
        <p className="mt-1 text-ink-2">
          A 6-month plan or a one-time lifetime purchase
        </p>
        <List items={PRO} />
      </article>
    </div>
  );
}
