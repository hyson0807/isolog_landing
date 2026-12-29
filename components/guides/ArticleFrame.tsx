import type { ReactNode } from "react";
import Link from "next/link";
import GuideCover from "./GuideCover";

export type Cover = { photo: string; alt: string; text: string };
export type TocItem = { id: string; label: string };

const QUIET = "transition-colors duration-150 hover:text-ink";

/** Cover across the whole page, under the title. */
export function WideCover({ cover }: { cover: Cover }) {
  return (
    <GuideCover
      photo={cover.photo}
      alt={cover.alt}
      text={cover.text}
      sizes="100vw"
      preload
      className="mt-8 rounded-2xl lg:mt-12 lg:aspect-[21/9] lg:rounded-[28px]"
    />
  );
}

// Layout shared by every article: title and `top` across the page, then the
// text in the middle with its contents list in the left margin.
export default function ArticleFrame({
  crumb,
  h1,
  top,
  toc,
  children,
}: {
  /** Last breadcrumb. */
  crumb: string;
  h1: string;
  top: ReactNode;
  toc: TocItem[];
  children: ReactNode;
}) {
  return (
    <article>
      <header className="wide pt-8 lg:pt-16">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-3">
          <Link href="/" className={QUIET}>
            Home
          </Link>
          <span className="px-1.5" aria-hidden>
            /
          </span>
          <Link href="/guides" className={QUIET}>
            Guides
          </Link>
          <span className="px-1.5" aria-hidden>
            /
          </span>
          <span className="text-ink-2">{crumb}</span>
        </nav>
        <h1 className="page-title mt-4 max-w-[22em] text-ink">{h1}</h1>
        {top}
      </header>

      <div className="wide grid grid-cols-[minmax(0,760px)] justify-center gap-x-10 pt-12 lg:pt-24 xl:grid-cols-[1fr_minmax(0,760px)_1fr]">
        <nav
          aria-label="On this page"
          className="hidden max-h-[calc(100vh-8rem)] max-w-60 self-start overflow-y-auto text-sm leading-snug text-ink-2 xl:sticky xl:top-24 xl:block"
        >
          <p className="font-medium text-ink">On this page</p>
          <ol className="mt-4 space-y-3">
            {toc.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className={QUIET}>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="min-w-0">{children}</div>
      </div>
    </article>
  );
}
