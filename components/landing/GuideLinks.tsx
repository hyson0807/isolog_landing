import Link from "next/link";
import Reveal from "@/components/Reveal";
import { GUIDES } from "@/content/guides";

// The first guides from content/guides, so new ones surface on the home page
// without touching this file. Reorder GUIDES to change what shows here.
const SHOWN = 6;

export default function GuideLinks() {
  return (
    <section id="guides" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-6">
        <Reveal className="md:col-span-4">
          <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Guides for the questions in between
          </h2>
          <p className="mt-4 max-w-xs leading-relaxed text-ink-2">
            Plain answers about Accutane and isotretinoin, each with its
            sources.
          </p>
          <p className="mt-6">
            <Link
              href="/guides"
              className="text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink"
            >
              All isotretinoin guides
            </Link>
          </p>
        </Reveal>
        <Reveal className="md:col-span-8">
          <ul className="border-b border-line">
            {GUIDES.slice(0, SHOWN).map((g) => (
              <li key={g.slug} className="border-t border-line">
                <Link href={`/guides/${g.slug}`} className="group block py-4">
                  <span className="text-lg font-medium text-ink transition-colors duration-150 group-hover:text-brand-ink">
                    {g.h1}
                  </span>
                  <span className="mt-1 block text-ink-2">{g.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
