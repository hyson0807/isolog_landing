import Image from "next/image";
import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/constants";

const LINK =
  "flex min-h-11 items-center transition-colors duration-150 hover:text-ink sm:min-h-0";

export default function Footer() {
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
            <Link href="/guides" className={LINK}>
              Isotretinoin guides
            </Link>
            <Link href="/accutane-tracker" className={LINK}>
              Accutane tracker guide
            </Link>
            <Link href="/guides/accutane-cumulative-dose-calculator" className={LINK}>
              Cumulative dose calculator
            </Link>
            <Link href="/accutane-community" className={LINK}>
              Accutane community
            </Link>
            <Link href="/faq" className={LINK}>
              FAQ
            </Link>
            <Link href="/about" className={LINK}>
              About
            </Link>
            <a href={`mailto:${SUPPORT_EMAIL}`} className={LINK}>
              Support
            </a>
            <Link href="/privacy" className={LINK}>
              Privacy policy
            </Link>
            <Link href="/terms" className={LINK}>
              Terms of service
            </Link>
          </nav>
        </div>
        <div className="mt-8 space-y-3 border-t border-line pt-8 text-sm leading-relaxed text-ink-3">
          <p className="max-w-2xl">
            IsoLog is a personal tracking tool. It does not provide medical
            advice, diagnosis, or treatment. Always follow your
            dermatologist&apos;s guidance about your isotretinoin course.
          </p>
          <p>© {new Date().getFullYear()} IsoLog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
