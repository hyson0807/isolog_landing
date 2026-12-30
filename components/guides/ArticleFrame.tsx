import type { ReactNode } from "react";
import Link from "next/link";
import GuideCover from "./GuideCover";

export type Cover = { photo: string; alt: string; text: string };

const QUIET = "transition-colors duration-150 hover:text-ink";

// Layout shared by every article: title, summary, cover and text in one
// centered column. A `tool` takes the place of the summary, above the cover.
export default function ArticleFrame({
  crumb,
  h1,
  summary,
  cover,
  tool,
  children,
}: {
  /** Last breadcrumb. */
  crumb: string;
  h1: string;
  summary: string;
  cover: Cover;
  tool?: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="wide pt-8 lg:pt-16">
      <div className="mx-auto w-full max-w-[760px]">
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
        <h1 className="page-title mt-4 text-ink">{h1}</h1>
        {tool ? (
          <div className="mt-5 lg:mt-8">{tool}</div>
        ) : (
          <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{summary}</p>
        )}
        <GuideCover
          photo={cover.photo}
          alt={cover.alt}
          text={cover.text}
          sizes="(min-width: 820px) 760px, 100vw"
          preload={!tool}
          className={`mb-8 rounded-2xl ${tool ? "mt-12 lg:mt-16" : "mt-8 lg:mt-10"}`}
        />
        {children}
      </div>
    </article>
  );
}
