import Image from "next/image";
import Reveal from "@/components/Reveal";
import Phone from "./Phone";

// The suggestion chips Iso offers in the app.
const PROMPTS = [
  "Can I drink at my next plan?",
  "My lips and skin are so dry",
  "What should I ask my derm next visit?",
];

export default function Iso() {
  return (
    <section id="iso" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 md:grid-cols-2 md:gap-12">
        <Reveal className="md:order-2">
          <div className="size-20 overflow-hidden rounded-full border border-line bg-white">
            <Image
              src="/app/iso.png"
              alt="Iso, a small capsule-shaped character"
              width={80}
              height={80}
              className="size-full scale-110 object-cover"
            />
          </div>
          <h2 className="mt-6 text-balance text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Iso already knows your dose
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-7 text-ink-2">
            Iso is the AI assistant inside IsoLog. Ask about a drinking plan,
            dry lips or a side effect, and it answers with your last four weeks
            of logs in view. It can also line up questions for your next
            appointment.
          </p>
          <ul className="mt-8 flex flex-col items-start gap-2">
            {PROMPTS.map((p) => (
              <li
                key={p}
                className="rounded-[20px] border border-line bg-white px-4 py-2 text-[15px] text-ink"
              >
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-ink-3">
            Iso is in beta. It is an AI, not a doctor, and it won&apos;t set
            your dose or diagnose anything.
          </p>
        </Reveal>

        <Reveal delay={60} className="md:order-1">
          <div className="relative h-[480px] overflow-hidden rounded-[28px] bg-brand-tint md:h-[560px]">
            <Phone
              src="/app/counselor.jpg"
              alt="A chat with Iso about drinking at a wedding while on 30 mg a day, and questions to ask at the next visit"
              sizes="300px"
              className="absolute left-1/2 top-10 w-[248px] -translate-x-1/2 sm:w-[300px] md:top-12"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
