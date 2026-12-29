"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import FloatingDownload from "./FloatingDownload";
import MobileNav from "./MobileNav";

const NAV = [
  { href: "/guides/accutane-cumulative-dose-calculator", label: "Calculator" },
  { href: "/guides", label: "Guides" },
  { href: "/faq", label: "FAQ" },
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

// True while real store buttons (hero, final download section) are on screen.
// `initial` is the guess before the first measurement, to avoid a flash.
function useStoreBadgesInView(initial: boolean) {
  const [inView, setInView] = useState(initial);

  useEffect(() => {
    const badges = document.querySelectorAll("[data-store-badges]");
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setInView(visible.size > 0);
    });
    badges.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);

  return inView;
}

export default function Header() {
  const scrolledAway = useHeaderHidden();
  // Only the home page opens with store buttons on the first screen.
  const pathname = usePathname();
  const home = pathname === "/";
  const badgesInView = useStoreBadgesInView(home);
  // The calculator is also a guide, so the first match in NAV wins.
  const active = NAV.find(({ href }) => pathname === href || pathname.startsWith(`${href}/`));
  const [menuOpen, setMenuOpen] = useState(false);
  // An open menu keeps the header in place.
  const hidden = scrolledAway && !menuOpen;

  return (
    <>
      <header
        id="site-header"
        // landing.css recolors it over the night scenes of the home page.
        className={`sticky top-0 z-50 bg-page transition-transform duration-300 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="wide flex h-16 items-center justify-between gap-6 max-md:pr-3">
          <Link href="/" className="flex h-11 items-center gap-2">
            <Image
              src="/logo.png"
              alt=""
              width={32}
              height={32}
              className="size-8 rounded-lg"
            />
            <span className="brand text-lg font-semibold text-ink">IsoLog</span>
          </Link>
          <nav
            aria-label="Main"
            className="menu ml-auto hidden items-center gap-8 pr-2 text-[15px] text-ink-2 md:flex"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item === active ? "page" : undefined}
                className="transition-colors duration-150 hover:text-ink aria-[current]:font-medium aria-[current]:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <Link
              href="/#download"
              // One primary action per screen: while the store buttons are
              // visible this one steps back to an outline.
              className={`get flex h-11 items-center rounded-[10px] border px-5 text-[15px] font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] md:h-10 ${
                badgesInView
                  ? "border-ink/20 text-ink hover:bg-ink/5"
                  : "border-ink bg-ink text-white hover:border-[#262d47] hover:bg-[#262d47]"
              }`}
            >
              Download
            </Link>
            <MobileNav items={NAV} open={menuOpen} onOpenChange={setMenuOpen} />
          </div>
        </div>
      </header>
      {/* The home page is one long scene; a floating button would cover it. */}
      {!home && <FloatingDownload show={hidden && !badgesInView} />}
    </>
  );
}
