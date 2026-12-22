import Image from "next/image";
import Reveal from "@/components/Reveal";

// The suggestion chips Iso offers in the app.
const PROMPTS = [
  "Can I drink at my next plan?",
  "My lips and skin are so dry",
  "What should I ask my derm next visit?",
];

function Bubble({
  from,
  children,
}: {
  from: "me" | "iso";
  children: React.ReactNode;
}) {
  return from === "me" ? (
    <p className="ml-auto max-w-[85%] rounded-[18px] rounded-br-md bg-[#ffe9d2] px-4 py-2.5 text-[15px] leading-snug text-ink">
      {children}
    </p>
  ) : (
    <div className="flex items-end gap-2">
      <Image
        src="/app/iso.png"
        alt=""
        width={28}
        height={28}
        className="size-7 shrink-0 rounded-full bg-white"
      />
      <div className="max-w-[85%] rounded-[18px] rounded-bl-md bg-white px-4 py-2.5 text-[15px] leading-snug text-ink">
        {children}
      </div>
    </div>
  );
}

// A real Iso conversation from the app, set in HTML so it stays readable at
// any size.
function Chat() {
  return (
    <div className="flex h-full flex-col justify-end gap-3 rounded-[20px] bg-page p-4 sm:p-6">
      <Bubble from="me">Friend&apos;s wedding in 12 days. Can I have a drink?</Bubble>
      <Bubble from="iso">
        I see the wedding on your calendar. At 30 mg a day, alcohol adds extra
        load on your liver, so most prescribers ask you to keep it minimal.
      </Bubble>
      <Bubble from="me">What should I ask at my next visit?</Bubble>
      <Bubble from="iso">
        <p>Try these:</p>
        <ol className="mt-1 list-decimal space-y-0.5 pl-5">
          <li>Is an occasional drink okay at 30 mg?</li>
          <li>Should I check my liver levels first?</li>
          <li>Anything besides lip balm for dry lips?</li>
        </ol>
        <p className="mt-2">
          Your logs show breakouts calmed down this month. Worth mentioning
          too.
        </p>
      </Bubble>
      <ul className="mt-1 flex flex-col items-start gap-2 pl-9">
        {PROMPTS.map((p) => (
          <li
            key={p}
            className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm text-ink"
          >
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Iso() {
  return (
    <section id="iso" className="scroll-mt-16 py-16 md:py-24">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-2 rounded-[28px] border border-line bg-white p-2 md:grid-cols-2">
          <div className="flex flex-col justify-center px-4 pb-8 pt-6 sm:px-8 md:px-10 md:py-12">
            <Image
              src="/app/iso.png"
              alt="Iso, a small capsule-shaped character"
              width={144}
              height={144}
              className="-ml-3 size-36 [mask-image:radial-gradient(closest-side,#000_72%,transparent_98%)]"
            />
            <h2 className="mt-2 text-balance text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
              Iso already knows your dose
            </h2>
            <p className="mt-4 text-lg leading-7 text-ink-2">
              Iso is the AI assistant inside IsoLog. Ask about a drinking plan,
              dry lips or a side effect, and it answers with your last four
              weeks of logs in view. It can also line up questions for your
              next appointment.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-ink-3">
              Iso is in beta. It is an AI, not a doctor, and it won&apos;t set
              your dose or diagnose anything.
            </p>
          </div>
          <Chat />
        </div>
      </Reveal>
    </section>
  );
}
