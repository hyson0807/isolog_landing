"use client";

import Link from "next/link";

// Section links for small screens, behind one menu button.
export default function MobileNav({
  items,
  open,
  onOpenChange: setOpen,
}: {
  items: { href: string; label: string }[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="flex size-11 items-center justify-center rounded-[10px] text-ink transition-colors duration-150 hover:bg-ink/5"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="size-6"
          aria-hidden
        >
          {open ? (
            <path d="M6 6l12 12M18 6 6 18" />
          ) : (
            <path d="M4 8h16M4 16h16" />
          )}
        </svg>
      </button>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="absolute inset-x-0 top-16 animate-open border-b border-line bg-page px-5 pb-3 shadow-[0_8px_24px_rgba(22,27,46,0.06)]"
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex h-12 items-center border-t border-line text-base text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
