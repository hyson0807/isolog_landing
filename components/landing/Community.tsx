import Link from "next/link";
import Reveal from "@/components/Reveal";
import Phone from "./Phone";

const POINTS = [
  "Read everything without an account, and post as a guest",
  "Posts and comments translate between English, Korean, German and Chinese",
  "Report and block tools on every post",
];

const ANSWERS = [
  { name: "Week8onIso", text: "Balm before bed, every single night" },
  { name: "LipBalmAddict", text: "A humidifier next to my bed" },
];

// The daily question as it reads in the app, rebuilt in HTML so the text stays
// sharp. Sample content only.
function DailyQuestion({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-line bg-white p-5 shadow-[0_8px_24px_rgba(22,27,46,0.06)] ${className}`}
    >
      <p className="text-sm font-medium text-brand-ink">Daily question</p>
      <p className="mt-1 text-lg font-medium leading-snug text-ink">
        What got your lips through this week?
      </p>
      <ul className="mt-4">
        {ANSWERS.map((a) => (
          <li key={a.name} className="border-t border-line py-3">
            <p className="text-[15px] leading-snug text-ink">{a.text}</p>
            <p className="mt-1 text-sm text-ink-3">{a.name}</p>
          </li>
        ))}
      </ul>
      <p className="border-t border-line pt-3 text-sm text-ink-2">
        See other answers
      </p>
    </div>
  );
}

export default function Community() {
  return (
    <section id="community" className="scroll-mt-16 py-16 md:py-24">
      {/* On phones the screen comes right after the intro, before the list. */}
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-8 px-5 sm:px-8 md:grid-cols-2">
        <Reveal className="md:col-start-1 md:row-start-1 md:self-end">
          <h2 className="text-balance text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Answer the daily question, then read everyone else&apos;s
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-7 text-ink-2">
            After you check in, the IsoLog community asks one short question
            about life on isotretinoin. Share a line or two and see how other people on the
            same treatment answered.
          </p>
        </Reveal>

        <Reveal
          delay={60}
          className="md:col-start-2 md:row-span-2 md:row-start-1 md:self-center"
        >
          <div className="relative h-[560px] overflow-hidden rounded-[28px] border border-line bg-white">
            <Phone
              src="/app/community.jpg"
              alt="IsoLog community feed with experience posts, questions and a Daily Q tab"
              sizes="280px"
              className="absolute right-5 top-8 w-[248px] sm:right-12 sm:top-10 md:top-12 md:w-[280px]"
            />
            <DailyQuestion className="absolute bottom-5 left-5 w-[256px] sm:left-8 sm:w-[288px]" />
          </div>
        </Reveal>

        <Reveal className="md:col-start-1 md:row-start-2 md:self-start">
          <ul className="max-w-xl border-b border-line md:border-b-0">
            {POINTS.map((p) => (
              <li
                key={p}
                className="border-t border-line py-4 leading-relaxed text-ink-2"
              >
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link
              href="/accutane-community"
              className="text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink"
            >
              How it compares with Reddit and other Accutane communities
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
