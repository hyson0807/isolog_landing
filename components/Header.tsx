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
  const home = usePathname() === "/";
  const badgesInView = useStoreBadgesInView(home);
  const [menuOpen, setMenuOpen] = useState(false);
  // An open menu keeps the header in place.
  const hidden = scrolledAway && !menuOpen;

  return (
    <>
      <header
        id="site-header"
        // The home page runs edge to edge, and landing.css recolors the header
        // over its night scenes.
        className={`sticky top-0 z-50 transition-transform duration-300 ${
          home ? "bg-page" : "border-b border-line bg-page/90 backdrop-blur-md"
        } ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`mx-auto flex h-16 items-center justify-between gap-6 ${
            home
              ? "max-w-[1920px] pl-5 pr-3 md:px-[clamp(20px,1.7vw,32px)]"
              : "max-w-6xl pl-5 pr-3 sm:px-8"
          }`}
        >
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
                className="transition-colors duration-150 hover:text-ink"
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
