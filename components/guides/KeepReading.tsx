import Image from "next/image";
import Link from "next/link";
import type { Guide } from "@/content/guides";

const LINK =
  "text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink";

// "What to read next" block at the end of every guide-style page, so a reader
// who reaches the bottom always has somewhere to go.
export default function KeepReading({
  guides,
  title = "Keep reading",
  plain = false,
}: {
  guides: Guide[];
  title?: string;
  /** Sit on the page background, for use right after a white section. */
  plain?: boolean;
}) {
  return (
    <section className={plain ? "" : "border-t border-line bg-white"}>
      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 lg:py-16">
        <h2 className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
        <ul className="mt-4 border-b border-line">
          {guides.map((g) => (
            <li key={g.slug} className="border-t border-line">
              <Link
                href={`/guides/${g.slug}`}
                className="group flex items-start gap-4 py-5 sm:gap-6"
              >
                <Image
                  src={`/guides/${g.cover.photo}.jpg`}
                  alt=""
                  width={160}
                  height={90}
                  sizes="160px"
                  className="aspect-video w-28 shrink-0 rounded-lg object-cover sm:w-40"
                />
                <span>
                  <span className="block text-lg font-medium leading-snug text-ink transition-colors duration-150 group-hover:text-brand-ink">
                    {g.h1}
                  </span>
                  <span className="mt-1 block text-ink-2">{g.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/guides" className={LINK}>
            All isotretinoin guides
          </Link>
        </p>
      </div>
    </section>
  );
}
