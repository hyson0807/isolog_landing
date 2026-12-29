import Image from "next/image";
import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/constants";

const LINKS = [
  { href: "/guides", label: "Isotretinoin guides" },
  { href: "/accutane-tracker", label: "Accutane tracker guide" },
  { href: "/guides/accutane-cumulative-dose-calculator", label: "Cumulative dose calculator" },
  { href: "/accutane-community", label: "Accutane community" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: `mailto:${SUPPORT_EMAIL}`, label: "Support" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of service" },
];

const LINK =
  "flex min-h-11 items-center transition-colors duration-150 hover:text-ink sm:min-h-0";

function Links({ className }: { className: string }) {
  return LINKS.map(({ href, label }) =>
    href.startsWith("/") ? (
      <Link key={href} href={href} className={className}>
        {label}
      </Link>
    ) : (
      <a key={href} href={href} className={className}>
        {label}
      </a>
    ),
  );
}

function SmallPrint() {
  return (
    <>
      <p className="max-w-2xl">
        IsoLog is a personal tracking tool. It does not provide medical advice,
        diagnosis, or treatment. Always follow your dermatologist&apos;s
        guidance about your isotretinoin course.
      </p>
      <p>© {new Date().getFullYear()} IsoLog. All rights reserved.</p>
    </>
  );
}

/** `compact`: the home page fits it on one screen with the download section. */
export default function Footer({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <footer className="mx-auto grid w-full max-w-[1920px] gap-3 px-[clamp(20px,1.7vw,32px)] pb-5 pt-4 sm:gap-8 sm:pb-8 sm:pt-7 min-[1101px]:grid-cols-[7fr_5fr] min-[1101px]:gap-16">
        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-[18px] text-sm text-ink-2 sm:grid sm:grid-cols-[repeat(3,auto)] sm:justify-start sm:gap-x-7 sm:gap-y-1.5 sm:text-[15px] sm:leading-[2]"
        >
          <Links className="py-[9px] transition-colors duration-150 hover:text-ink sm:py-0" />
        </nav>
        <div className="text-xs leading-normal text-ink-3 sm:text-sm sm:leading-relaxed">
          <SmallPrint />
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-line bg-page">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-12">
          <Link href="/" className="flex h-11 shrink-0 items-center gap-2">
            <Image
              src="/logo.png"
              alt=""
              width={32}
              height={32}
              className="size-8 rounded-lg"
            />
            <span className="text-lg font-semibold text-ink">IsoLog</span>
          </Link>
          <nav
            aria-label="Footer"
            className="flex flex-col text-[15px] text-ink-2 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-2"
          >
            <Links className={LINK} />
          </nav>
        </div>
        <div className="mt-8 space-y-3 border-t border-line pt-8 text-sm leading-relaxed text-ink-3">
          <SmallPrint />
        </div>
      </div>
    </footer>
  );
}
