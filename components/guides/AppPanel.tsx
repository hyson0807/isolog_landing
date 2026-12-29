import Phone from "@/components/landing/Phone";
import StoreBadges from "@/components/StoreBadges";
import type { Guide, Screen } from "@/content/guides/types";
import RichText from "./RichText";

const ALT: Record<Screen, string> = {
  home: "IsoLog home screen with today's dose, a check-in button and the treatment total",
  calendar: "IsoLog calendar with taken days, scheduled days and a drinking plan",
  dosage: "IsoLog tracking screen with the total dosage on a chart and progress toward a goal",
  community: "IsoLog community feed with experience posts and questions",
  counselor: "A chat with Iso, the counselor in IsoLog",
};

// Closes a guide: what IsoLog does for this topic, with a real screenshot.
export default function AppPanel({ h, text, screen }: Guide["app"]) {
  return (
    <section className="grid items-end gap-8 overflow-hidden rounded-2xl border border-line bg-white px-6 pt-8 sm:grid-cols-[1fr_220px] sm:px-8">
      <div className="sm:self-center sm:pb-8">
        <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink">{h}</h2>
        <p className="mt-3 leading-relaxed text-ink-2">
          <RichText text={text} />
        </p>
        <StoreBadges className="mt-6" />
        <p className="mt-3 text-sm text-ink-3">Free to download on iOS and Android</p>
      </div>
      <div className="mx-auto h-72 w-[220px] overflow-hidden px-1 pt-1 sm:h-80">
        <Phone src={`/app/${screen}.jpg`} alt={ALT[screen]} sizes="220px" />
      </div>
    </section>
  );
}
