import Image from "next/image";
import Reveal from "@/components/Reveal";
import StoreBadges from "@/components/StoreBadges";

// The app's week strip: taken days, today outlined, upcoming days tinted.
const WEEK = [
  { d: "Sun", n: 13, s: "taken" },
  { d: "Mon", n: 14, s: "taken" },
  { d: "Tue", n: 15, s: "taken" },
  { d: "Wed", n: 16, s: "today" },
  { d: "Thu", n: 17, s: "next" },
  { d: "Fri", n: 18, s: "next" },
  { d: "Sat", n: 19, s: "next" },
] as const;

const CELL = {
  taken: "bg-[#dcfce7] text-[#166534]",
  today: "bg-white text-brand-ink ring-2 ring-inset ring-brand",
  next: "bg-brand-tint text-brand-ink",
};

export default function FinalCta() {
  return (
    <section id="download" className="scroll-mt-16 pb-16 pt-8 md:pb-24">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center rounded-[28px] border border-line bg-white px-5 py-16 text-center md:py-20">
          <Image
            src="/logo.png"
            alt=""
            width={64}
            height={64}
            className="size-16 rounded-2xl"
          />
          <h2 className="mt-6 text-balance text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Start with today&apos;s dose
          </h2>
          <ol
            aria-hidden
            className="mt-8 flex gap-1.5 text-xs text-ink-3 sm:gap-2"
          >
            {WEEK.map((day) => (
              <li key={day.d} className="flex flex-col items-center gap-1.5">
                {day.d}
                <span
                  className={`flex size-9 items-center justify-center rounded-[10px] text-[15px] font-medium tabular-nums sm:size-10 ${CELL[day.s]}`}
                >
                  {day.n}
                </span>
              </li>
            ))}
          </ol>
          <StoreBadges className="mt-8 w-full max-w-sm justify-center sm:max-w-none" />
          <p className="mt-4 text-sm text-ink-3">
            Free to download on iOS and Android
          </p>
        </div>
      </Reveal>
    </section>
  );
}
