import { Fragment } from "react";
import Link from "next/link";

const LINK =
  "text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink";

// Guide text is plain strings. The one bit of markup it may contain is an
// internal link, written [label](/path). Everything else is printed as is.
export default function RichText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\(\/[^)]*\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
    return link ? (
      <Link key={i} href={link[2]} className={LINK}>
        {link[1]}
      </Link>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    );
  });
}
