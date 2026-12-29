import { Fragment } from "react";
import Link from "next/link";
import { SOURCES, type SourceKey } from "@/content/guides/sources";

const LINK =
  "text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink";

const isSource = (key: string): key is SourceKey => key in SOURCES;

// Guide text is plain strings with three bits of markup:
//   **bold**, [label](/path) for this site, [label](src:key) for a source.
// Everything else is printed as is.
export default function RichText({ text }: { text: string }) {
  return text
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\((?:\/|src:)[^)]*\))/)
    .map((part, i) => {
      const bold = part.match(/^\*\*([^*]+)\*\*$/);
      if (bold)
        return (
          <strong key={i} className="font-semibold text-ink">
            {bold[1]}
          </strong>
        );
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (!link) return <Fragment key={i}>{part}</Fragment>;
      const [, label, target] = link;
      if (!target.startsWith("src:"))
        return (
          <Link key={i} href={target} className={LINK}>
            {label}
          </Link>
        );
      const key = target.slice(4);
      // Fails the build on a typo instead of shipping a dead citation.
      if (!isSource(key)) throw new Error(`Unknown source "${key}" in guide text`);
      return (
        <a
          key={i}
          href={SOURCES[key].url}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK}
        >
          {label}
        </a>
      );
    });
}
