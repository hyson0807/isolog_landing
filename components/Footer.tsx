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

export default function Footer() {
  return (
    <footer className="wide grid gap-3 pb-5 pt-4 sm:gap-8 sm:pb-8 sm:pt-7 min-[1101px]:grid-cols-[7fr_5fr] min-[1101px]:gap-16">
      <nav
        aria-label="Footer"
        className="flex flex-wrap gap-x-[18px] text-sm text-ink-2 sm:grid sm:grid-cols-[repeat(3,auto)] sm:justify-start sm:gap-x-7 sm:gap-y-1.5 sm:text-[15px] sm:leading-[2]"
      >
        {LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="py-[9px] transition-colors duration-150 hover:text-ink sm:py-0"
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="text-xs leading-normal text-ink-3 sm:text-sm sm:leading-relaxed">
        <p className="max-w-2xl">
          IsoLog is a personal tracking tool. It does not provide medical
          advice, diagnosis, or treatment. Always follow your
          dermatologist&apos;s guidance about your isotretinoin course.
        </p>
        <p>© {new Date().getFullYear()} IsoLog. All rights reserved.</p>
      </div>
    </footer>
  );
}
