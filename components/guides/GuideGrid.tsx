"use client";

import { useState } from "react";
import GuideCard, { type CardInfo } from "./GuideCard";

const ALL = "All";
const GRID = "grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3";

// The guide list with category tabs. "All" is the first render, so every link
// is in the HTML that search engines and readers without JavaScript get.
export default function GuideGrid({
  categories,
  featured,
  cards,
}: {
  categories: readonly string[];
  featured: CardInfo[];
  cards: CardInfo[];
}) {
  const [active, setActive] = useState(ALL);
  const shown =
    active === ALL ? cards : [...featured, ...cards].filter((c) => c.tag === active);

  return (
    <>
      <div role="group" aria-label="Filter guides by topic" className="flex flex-wrap gap-2">
        {[ALL, ...categories].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={active === name}
            onClick={() => setActive(name)}
            className={`min-h-11 cursor-pointer rounded-full px-4.5 text-[15px] font-medium transition-colors duration-150 ${
              active === name
                ? "bg-ink text-white"
                : "bg-ink/5 text-ink-2 hover:bg-ink/10 hover:text-ink"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {active === ALL && (
        <section className="mt-10 lg:mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">Start here</h2>
          <div className={`mt-6 ${GRID}`}>
            {featured.map((c) => (
              <GuideCard key={c.href} card={c} />
            ))}
          </div>
        </section>
      )}

      <section className={active === ALL ? "mt-16 lg:mt-20" : "mt-10 lg:mt-12"}>
        <h2 className="text-2xl font-semibold tracking-tight text-ink">
          {active === ALL ? "More guides" : active}
        </h2>
        <div className={`mt-6 ${GRID}`}>
          {shown.map((c) => (
            <GuideCard key={c.href} card={c} />
          ))}
        </div>
      </section>
    </>
  );
}
