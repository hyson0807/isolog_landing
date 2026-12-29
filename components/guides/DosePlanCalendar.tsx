"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { DAY, isDoseDay } from "@/lib/doseCourse";

const fmt = (day: number, options: Intl.DateTimeFormatOptions) =>
  new Date(day).toLocaleDateString("en-US", { timeZone: "UTC", ...options });

function Chevron({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={d} />
    </svg>
  );
}

const NAV =
  "grid h-11 min-w-11 place-items-center rounded-xl transition-colors duration-150 hover:bg-page disabled:opacity-25 disabled:hover:bg-transparent";

type Props = {
  value: number;
  schedule: number;
  min: number;
  max: number;
  today: number;
  onPick: (day: number) => void;
  onClose: () => void;
};

/**
 * Start date picker. Tints the days a dose falls on, so the chosen schedule is
 * visible instead of explained. A bottom sheet on phones, a popover above that.
 */
export default function DosePlanCalendar({
  value,
  schedule,
  min,
  max,
  today,
  onPick,
  onClose,
}: Props) {
  const [view, setView] = useState(() => {
    const d = new Date(value);
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() };
  });
  const [months, setMonths] = useState(false);
  const [cursor, setCursor] = useState(value);
  const [above, setAbove] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(true);

  // Open upwards when there is no room below the field.
  useLayoutEffect(() => {
    const anchor = panel.current?.parentElement?.getBoundingClientRect();
    if (anchor) setAbove(anchor.bottom + 390 > window.innerHeight && anchor.top > 390);
  }, []);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    panel.current
      ?.querySelector<HTMLButtonElement>(`[data-day="${cursor}"]`)
      ?.focus({ preventScroll: true });
  }, [cursor, months]);

  const { y, m } = view;
  const first = Date.UTC(y, m, 1);
  const count = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const last = first + (count - 1) * DAY;
  const hasPrev = (months ? Date.UTC(y, 0, 1) : first) > min;
  const hasNext = (months ? Date.UTC(y + 1, 0, 1) : last + DAY) <= max;
  // The one day Tab lands on.
  const tabStop =
    cursor >= first && cursor <= last ? cursor : Math.min(Math.max(first, min), max);

  const show = (day: number) => {
    const d = new Date(day);
    setView({ y: d.getUTCFullYear(), m: d.getUTCMonth() });
  };
  const step = (by: number) =>
    months ? setView({ y: y + by, m }) : show(Date.UTC(y, m + by, 1));

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key === "Tab") {
      const stops = [
        ...panel.current!.querySelectorAll<HTMLButtonElement>(
          'button:not(:disabled):not([tabindex="-1"])',
        ),
      ];
      const edge = e.shiftKey ? stops[0] : stops[stops.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? stops[stops.length - 1] : stops[0]).focus();
      }
      return;
    }
    const by = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[e.key];
    const from = Number((e.target as HTMLElement).dataset.day);
    if (!by || !from) return;
    e.preventDefault();
    const next = Math.min(max, Math.max(min, from + by * DAY));
    moveFocus.current = true;
    show(next);
    setCursor(next);
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-ink/30 sm:bg-transparent"
        onClick={onClose}
        aria-hidden
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Choose a date"
        onKeyDown={onKeyDown}
        className={`fixed inset-x-0 bottom-0 z-50 animate-open rounded-t-3xl bg-white px-4 pb-6 pt-4 sm:absolute sm:right-auto sm:w-[356px] sm:rounded-2xl sm:border sm:border-line sm:p-3 sm:shadow-[0_12px_32px_rgb(22_27_46/0.12)] ${
          above ? "sm:bottom-full sm:mb-2" : "sm:bottom-auto sm:top-full sm:mt-2"
        }`}
      >
        <div className="mb-1 flex items-center justify-between">
          <button type="button" className={NAV} aria-label="Previous" disabled={!hasPrev} onClick={() => step(-1)}>
            <Chevron d="m15 18-6-6 6-6" />
          </button>
          <button
            type="button"
            aria-label={months ? "Back to days" : `${fmt(first, { month: "long", year: "numeric" })}, choose month`}
            onClick={() => setMonths(!months)}
            className="flex h-11 items-center gap-1.5 rounded-xl px-3 text-[17px] font-medium transition-colors duration-150 hover:bg-page"
          >
            {months ? y : fmt(first, { month: "long", year: "numeric" })}
            {!months && (
              <span className="text-ink-3">
                <Chevron d="m6 9 6 6 6-6" />
              </span>
            )}
          </button>
          <button type="button" className={NAV} aria-label="Next" disabled={!hasNext} onClick={() => step(1)}>
            <Chevron d="m9 18 6-6-6-6" />
          </button>
        </div>

        {months ? (
          <div className="grid grid-cols-3 gap-2 pt-2">
            {Array.from({ length: 12 }, (_, i) => {
              const start = Date.UTC(y, i, 1);
              const end = Date.UTC(y, i + 1, 0);
              const selected = value >= start && value <= end;
              return (
                <button
                  key={i}
                  type="button"
                  disabled={end < min || start > max}
                  onClick={() => {
                    moveFocus.current = true;
                    setView({ y, m: i });
                    setMonths(false);
                    setCursor(Math.min(Math.max(start, min), max));
                  }}
                  className={`h-14 rounded-xl transition-colors duration-150 disabled:text-ink-3/50 ${
                    selected ? "bg-ink text-white" : "enabled:hover:bg-page"
                  }`}
                >
                  {fmt(start, { month: "short" })}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mx-auto grid max-w-[372px] grid-cols-7 gap-1">
            {[..."SMTWTFS"].map((d, i) => (
              <span key={i} className="py-1.5 text-center text-[13px] text-ink-3" aria-hidden>
                {d}
              </span>
            ))}
            {Array.from({ length: count }, (_, i) => {
              const day = first + i * DAY;
              const selected = day === value;
              const tone = selected
                ? "bg-ink text-white"
                : isDoseDay(day, value, schedule)
                  ? "bg-brand-tint font-medium text-brand-ink"
                  : "enabled:hover:bg-page";
              return (
                <button
                  key={day}
                  type="button"
                  data-day={day}
                  tabIndex={day === tabStop ? 0 : -1}
                  disabled={day < min || day > max}
                  aria-label={fmt(day, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                  aria-pressed={selected}
                  aria-current={day === today ? "date" : undefined}
                  onClick={() => {
                    setCursor(day);
                    onPick(day);
                  }}
                  style={i === 0 ? { gridColumnStart: new Date(first).getUTCDay() + 1 } : undefined}
                  className={`relative h-11 rounded-xl tabular-nums transition-colors duration-150 disabled:text-ink-3/50 ${tone}`}
                >
                  {i + 1}
                  {day === today && (
                    <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-current" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
