import Reveal from "@/components/Reveal";
import Phone from "./Phone";

const LANGUAGES = ["English", "한국어", "Deutsch", "繁體中文"];
const WEEK = [13, 14, 15, 16, 17, 18, 19];

export default function More() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            A few more things it does
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-12 md:gap-6">
          <Reveal className="min-w-0 md:col-span-7">
            <article className="relative grid h-full overflow-hidden rounded-3xl border border-line bg-white sm:grid-cols-2">
              <div className="p-6 md:p-8">
                <h3 className="text-xl font-medium text-ink">
                  Reading, already collected
                </h3>
                <p className="mt-2 leading-relaxed text-ink-2">
                  Articles on dosing, side effects and skin care from around
                  the web, in one list. Save the ones you want to come back
                  to.
                </p>
              </div>
              <div className="relative h-72 sm:h-auto sm:min-h-[26rem]">
                <Phone
                  src="/app/info.jpg"
                  alt="IsoLog articles list with saved isotretinoin reading"
                  sizes="248px"
                  className="absolute left-1/2 top-8 w-[232px] -translate-x-1/2 sm:top-10 sm:w-[248px]"
                />
              </div>
            </article>
          </Reveal>

          <div className="grid min-w-0 gap-4 md:col-span-5 md:gap-6">
            <Reveal delay={60}>
              <article className="flex h-full flex-col justify-between gap-8 rounded-3xl bg-[#1c1c1e] p-6 md:p-8">
                <ol aria-hidden className="grid max-w-[17.25rem] grid-cols-7 gap-1.5">
                  {WEEK.map((n, i) => (
                    <li
                      key={n}
                      className={`flex aspect-square items-center justify-center rounded-[10px] text-[15px] font-medium tabular-nums ${
                        i === 3
                          ? "text-[#ff8f66] ring-2 ring-inset ring-brand"
                          : i < 3
                            ? "bg-[#1f3327] text-[#86efac]"
                            : "bg-[#3a2a20] text-[#ff8f66]"
                      }`}
                    >
                      {n}
                    </li>
                  ))}
                </ol>
                <div>
                  <h3 className="text-xl font-medium text-white">Dark mode</h3>
                  <p className="mt-2 leading-relaxed text-white/70">
                    For the dose you take with the lights off. Follows your
                    phone, or set it yourself.
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={120}>
              <article className="flex h-full flex-col justify-between gap-8 rounded-3xl border border-line bg-white p-6 md:p-8">
                <p
                  aria-hidden
                  className="text-xl font-medium leading-relaxed text-ink sm:text-2xl"
                >
                  {LANGUAGES.map((l, i) => (
                    <span
                      key={l}
                      className={`inline-block whitespace-nowrap ${i === 0 ? "" : "text-ink-3"}`}
                    >
                      {i > 0 && <span className="px-1.5 text-ink-3/50">/</span>}
                      {l}
                    </span>
                  ))}
                </p>
                <div>
                  <h3 className="text-xl font-medium text-ink">Four languages</h3>
                  <p className="mt-2 leading-relaxed text-ink-2">
                    English, Korean, German and Traditional Chinese, picked up
                    from your phone.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
