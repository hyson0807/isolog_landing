"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { APP_STORE_URL, playStoreUrl } from "@/lib/constants";
import { trackDownloadClick } from "@/lib/track";

type Target = { href: string; platform: "ios" | "android" | null; label: string };

const FALLBACK: Target = {
  href: "/#download",
  platform: null,
  label: "Get the app",
};

// Bottom-center download button. The header shows it while the header itself
// is scrolled away and no real store buttons are on screen.
export default function FloatingDownload({ show: shown }: { show: boolean }) {
  const pathname = usePathname();
  const [target, setTarget] = useState<Target>(FALLBACK);

  // Phones go straight to their own store; everything else goes to the
  // download section, where both stores are offered.
  useEffect(() => {
    const ua = navigator.userAgent;
    const frame = requestAnimationFrame(() => {
      if (/iPhone|iPad|iPod/.test(ua)) {
        setTarget({ href: APP_STORE_URL, platform: "ios", label: "Get it on the App Store" });
      } else if (/Android/.test(ua)) {
        setTarget({ href: playStoreUrl(pathname), platform: "android", label: "Get it on Google Play" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  const external = target.platform !== null;

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-5 pb-[max(1rem,env(safe-area-inset-bottom))] transition-[opacity,transform] duration-300 ${
        shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
    >
      <a
        href={target.href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        onClick={() => target.platform && trackDownloadClick(target.platform)}
        tabIndex={shown ? 0 : -1}
        aria-hidden={!shown}
        className={`flex h-12 items-center gap-2.5 rounded-full bg-ink pl-2 pr-5 text-[15px] font-medium text-white shadow-[0_8px_24px_rgba(22,27,46,0.22)] transition-[background-color,transform] duration-150 hover:bg-[#262d47] active:scale-[0.98] ${
          shown ? "pointer-events-auto" : ""
        }`}
      >
        <Image
          src="/logo.png"
          alt=""
          width={32}
          height={32}
          className="size-8 rounded-full bg-white"
        />
        {target.label}
      </a>
    </div>
  );
}
