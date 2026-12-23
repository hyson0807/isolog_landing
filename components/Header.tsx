"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import FloatingDownload from "./FloatingDownload";
import MobileNav from "./MobileNav";

const NAV = [
  { href: "/#tracking", label: "Tracking" },
  { href: "/#community", label: "Community" },
  { href: "/#iso", label: "Iso" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/guides", label: "Guides" },
];

// The header slides away while you scroll down and comes back as soon as you
// scroll up. While it is away, a small download button sits at the bottom.
function useHeaderHidden() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      // Ignore tiny movements so the header does not flicker.
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 96);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return hidden;
}

export default function Header() {
  const scrolledAway = useHeaderHidden();
  const [menuOpen, setMenuOpen] = useState(false);
  // An open menu keeps the header in place.
  const hidden = scrolledAway && !menuOpen;

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-line bg-page/90 backdrop-blur-md transition-transform duration-300 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 pl-5 pr-3 sm:px-8">
          <Link href="/" className="flex h-11 items-center gap-2">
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
            aria-label="Main"
            className="hidden items-center gap-6 text-[15px] text-ink-2 md:flex lg:gap-8"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors duration-150 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <Link
              href="/#download"
              className="flex h-11 items-center rounded-[10px] bg-ink px-5 text-[15px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#262d47] active:scale-[0.98] md:h-10"
            >
              Download
            </Link>
            <MobileNav items={NAV} open={menuOpen} onOpenChange={setMenuOpen} />
          </div>
        </div>
      </header>
      <FloatingDownload headerHidden={hidden} />
    </>
  );
}
