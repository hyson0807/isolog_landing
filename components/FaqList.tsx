import Link from "next/link";
import type { FaqItem } from "@/content/faq";

/** Questions that open in place. The answers are in the HTML while closed. */
export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-b border-line">
      {items.map((item) => (
        <details key={item.q} className="group border-t border-line">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
            {item.q}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="size-5 shrink-0 text-ink-3 transition-[transform,color] duration-200 group-hover:text-ink group-open:rotate-45"
              aria-hidden
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </summary>
          <div className="max-w-2xl animate-open pb-6 leading-relaxed text-ink-2">
            <p>{item.a}</p>
            {item.link && (
              <p className="mt-3">
                <Link
                  href={item.link.href}
                  className="text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink"
                >
                  {item.link.label}
                </Link>
              </p>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
