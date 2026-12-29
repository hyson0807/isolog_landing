import Link from "next/link";
import type { Guide } from "@/content/guides";
import GuideCard, { toCard } from "./GuideCard";

// "What to read next" block at the end of every guide-style page, so a reader
// who reaches the bottom always has somewhere to go.
export default function KeepReading({
  guides,
  title = "Keep reading",
}: {
  guides: Guide[];
  title?: string;
}) {
  return (
    <section className="wide py-20 lg:py-28">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2 className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
        <Link
          href="/guides"
          className="text-ink-2 underline decoration-ink/30 underline-offset-4 transition-colors duration-150 hover:text-ink"
        >
          All isotretinoin guides
        </Link>
      </div>
      <div className="mt-8 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <GuideCard key={g.slug} card={toCard(g)} />
        ))}
      </div>
    </section>
  );
}
