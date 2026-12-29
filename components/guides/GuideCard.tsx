import Link from "next/link";
import GuideCover from "./GuideCover";

export type CardInfo = {
  href: string;
  title: string;
  summary: string;
  tag: string;
  cover: { photo: string; text: string };
};

export default function GuideCard({ card }: { card: CardInfo }) {
  return (
    <Link href={card.href} className="group block">
      <GuideCover
        photo={card.cover.photo}
        alt=""
        text={card.cover.text}
        sizes="(min-width: 1024px) 368px, (min-width: 640px) 50vw, 100vw"
        className="rounded-xl"
      />
      <span className="mt-4 block text-balance text-lg font-semibold leading-snug text-ink transition-colors duration-150 group-hover:text-brand-ink">
        {card.title}
      </span>
      <span className="mt-1.5 block leading-relaxed text-ink-2">{card.summary}</span>
      <span className="mt-3 inline-block rounded-md bg-ink/5 px-2.5 py-1 text-[13px] font-medium text-ink-2">
        {card.tag}
      </span>
    </Link>
  );
}
