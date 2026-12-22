import StoreBadges from "@/components/StoreBadges";
import { STORE_STATS } from "@/lib/constants";
import Phone from "./Phone";

export default function Hero() {
  return (
    <section aria-label="IsoLog introduction">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 sm:px-8 md:grid-cols-2 md:gap-12 md:pb-24 md:pt-16">
        <div className="animate-rise-in">
          <h1 className="text-balance text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.75rem]">
            Track every dose of your Accutane course
          </h1>
          <p className="mt-5 max-w-[32rem] text-lg leading-7 text-ink-2">
            IsoLog is an isotretinoin tracker. Check in each day, watch your
            cumulative dose add up, and compare notes with other people on the
            same treatment.
          </p>
          <StoreBadges className="mt-8 max-w-sm sm:max-w-none" />
          <p className="mt-4 flex items-center gap-1.5 text-sm text-ink-2">
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              className="size-4 text-brand"
              aria-hidden
            >
              <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8L10 1.8z" />
            </svg>
            {STORE_STATS.appStoreUS.rating} on the App Store. Free to download
          </p>
        </div>

        <div className="relative h-[420px] animate-rise-in overflow-hidden rounded-[28px] bg-brand-tint [animation-delay:80ms] sm:h-[520px] md:h-[560px] lg:h-[640px]">
          <Phone
            src="/app/home.jpg"
            alt="IsoLog home screen: today's 30 mg dose with a check-in button, this week's dose days, and a treatment total of 2,160 mg"
            preload
            sizes="(min-width: 1024px) 340px, (min-width: 640px) 300px, 248px"
            className="absolute left-1/2 top-10 w-[248px] -translate-x-1/2 sm:top-12 sm:w-[300px] lg:top-14 lg:w-[340px]"
          />
        </div>
      </div>
    </section>
  );
}
