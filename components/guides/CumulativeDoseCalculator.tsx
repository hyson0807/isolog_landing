"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import DosePlanCalendar from "@/components/guides/DosePlanCalendar";
import { DAY, HIGH, LB_PER_KG, LOW, SCHEDULES, courseFor } from "@/lib/doseCourse";

type Unit = "kg" | "lb";
/** `start: null` means today, which the prerendered page cannot know. */
type Row = { mg: string; schedule: number; start: number | null };

const num = (s: string) => parseFloat(s.replace(",", "."));
const mgOf = (s: string) => {
  const v = num(s);
  return v > 0 && v <= 200 ? v : 0;
};

const localToday = () => {
  const d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
};
const noSubscribe = () => () => {};

// Non-breaking spaces keep "Jun 6, 2027" on one line.
const date = (day: number, year = true) =>
  new Date(day)
    .toLocaleDateString("en-US", {
      timeZone: "UTC",
      month: "short",
      day: "numeric",
      ...(year && { year: "numeric" }),
    })
    .replace(/ /g, "\u00a0");

const BOX =
  "flex h-[52px] w-full items-center rounded-xl border border-line bg-white transition-colors duration-150";
const FIELD = `${BOX} pl-4 pr-1 focus-within:border-brand-ink`;
const INPUT =
  "min-w-0 flex-1 bg-transparent text-xl font-medium tabular-nums outline-none! placeholder:font-normal placeholder:text-ink-3/60";
const LABEL = "mb-2 block text-sm text-ink-2";
const MORE = "min-h-11 text-[15px] text-brand-ink hover:underline underline-offset-4";

function result(kg: number, unit: Unit, weight: string, rows: Row[], today: number, missed: number) {
  const reach = `You reach ${LOW} to ${HIGH} mg/kg`;
  const inRange = kg >= 30 && kg <= 250;
  if (weight && !inRange)
    return { label: unit === "kg" ? "Enter 30 to 250 kg" : "Enter 66 to 551 lb", value: null, perKg: 0 };
  if (!inRange || !today || rows.some((r) => !mgOf(r.mg))) return { label: reach, value: null, perKg: 0 };

  const { perKg, low, high } = courseFor(
    kg,
    rows.map((r) => ({ mg: mgOf(r.mg), schedule: r.schedule, start: r.start ?? today })),
    today,
    missed,
  );
  if (low === null || high === null) return { label: reach, value: "20+\u00a0years", perKg };
  if (high <= today) return { label: `You passed ${HIGH} mg/kg`, value: date(high), perKg };
  if (low <= today) return { label: `You reach ${HIGH} mg/kg`, value: date(high), perKg };
  const sameYear = new Date(low).getUTCFullYear() === new Date(high).getUTCFullYear();
  return { label: reach, value: `${date(low, !sameYear)} to ${date(high)}`, perKg };
}

export default function CumulativeDoseCalculator() {
  const today = useSyncExternalStore(noSubscribe, localToday, () => 0);
  const [unit, setUnit] = useState<Unit>("kg");
  const [weight, setWeight] = useState("");
  const [rows, setRows] = useState<Row[]>([{ mg: "10", schedule: 0, start: null }]);
  const [missed, setMissed] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const doseInput = useRef<HTMLInputElement>(null);
  const dateButton = useRef<HTMLButtonElement>(null);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(closing.current), []);

  const row = rows[rows.length - 1];
  const earlier = rows.slice(0, -1);
  const changed = earlier.length > 0;
  const start = row.start ?? today;
  const min = changed ? (earlier[earlier.length - 1].start ?? today) + DAY : today - 1095 * DAY;

  const kg = unit === "kg" ? num(weight) : num(weight) / LB_PER_KG;
  const out = result(kg, unit, weight, rows, today, missed ?? 0);

  const edit = (patch: Partial<Row>) => setRows([...earlier, { ...row, ...patch }]);
  const pickUnit = (next: Unit) => {
    const v = num(weight);
    if (next !== unit && v)
      setWeight(String(Math.round(next === "lb" ? v * LB_PER_KG : v / LB_PER_KG)));
    setUnit(next);
  };
  const addChange = () => {
    doseInput.current?.focus();
    if (!mgOf(row.mg)) return;
    setRows([...rows, { ...row, start: Math.max(today, start + DAY) }]);
  };
  const close = () => {
    clearTimeout(closing.current);
    setOpen(false);
    dateButton.current?.focus({ preventScroll: true });
  };
  const pickSchedule = (e: React.KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const next = (row.schedule + by + SCHEDULES.length) % SCHEDULES.length;
    edit({ schedule: next });
    (e.currentTarget.children[next] as HTMLElement).focus();
  };

  return (
    <div className="text-ink md:grid md:grid-cols-2 md:gap-5">
      <div className="space-y-5 rounded-t-3xl bg-white p-4 min-[380px]:p-5 md:space-y-7 md:rounded-[28px] md:p-7 lg:p-10">
        <div className={changed ? "space-y-5" : "grid grid-cols-[1.55fr_1fr] gap-3"}>
          <div className="min-w-0">
            <label htmlFor="calc-weight" className={LABEL}>
              Weight
            </label>
            <div className={FIELD}>
              <input
                id="calc-weight"
                className={INPUT}
                inputMode="decimal"
                autoComplete="off"
                placeholder={unit === "kg" ? "60" : "132"}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
              {(["kg", "lb"] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  aria-pressed={unit === u}
                  onClick={() => pickUnit(u)}
                  className={`h-[42px] w-11 shrink-0 rounded-[9px] text-[15px] transition-colors duration-150 ${
                    unit === u ? "bg-page font-medium" : "text-ink-3 hover:text-ink"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          {earlier.map((r, i) => {
            const text = `${mgOf(r.mg)} mg, ${SCHEDULES[r.schedule].label.toLowerCase()}`;
            return (
              <div key={r.start ?? "today"} className={`${BOX} pl-4`}>
                <button
                  type="button"
                  aria-label={`Edit ${text}, and remove later changes`}
                  onClick={() => setRows(rows.slice(0, i + 1))}
                  className="h-full min-w-0 flex-1 truncate text-left text-[15px]"
                >
                  {text}
                  <span className="ml-2.5 text-ink-3">{date(r.start ?? today, false)}</span>
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${text}`}
                  onClick={() => setRows(rows.filter((_, j) => j !== i))}
                  className="grid size-12 shrink-0 place-items-center text-ink-3 transition-colors duration-150 hover:text-ink"
                >
                  <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden>
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            );
          })}

          <div className="min-w-0">
            <label htmlFor="calc-dose" className={LABEL}>
              {changed ? "New dose" : "Dose"}
            </label>
            <div className={FIELD}>
              <input
                id="calc-dose"
                ref={doseInput}
                className={INPUT}
                inputMode="decimal"
                autoComplete="off"
                placeholder="10"
                value={row.mg}
                onChange={(e) => edit({ mg: e.target.value })}
                onFocus={(e) => e.target.select()}
              />
              <span className="pr-3 text-[15px] text-ink-3">mg</span>
            </div>
          </div>
        </div>

        <div>
          <p id="calc-often" className={LABEL}>
            How often
          </p>
          <div
            role="radiogroup"
            aria-labelledby="calc-often"
            onKeyDown={pickSchedule}
            className="grid grid-cols-3 gap-1.5 min-[380px]:gap-2"
          >
            {SCHEDULES.map((s, i) => (
              <button
                key={s.label}
                type="button"
                role="radio"
                aria-checked={row.schedule === i}
                tabIndex={row.schedule === i ? 0 : -1}
                onClick={() => edit({ schedule: i })}
                className={`h-12 whitespace-nowrap rounded-xl border text-[13px] transition-colors duration-150 min-[380px]:text-sm ${
                  row.schedule === i
                    ? "border-ink bg-ink text-white"
                    : "border-line hover:border-ink/30"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p id="calc-date" className={LABEL}>
            {changed ? "Changed on" : "Start date"}
          </p>
          <div className="relative">
            <button
              ref={dateButton}
              id="calc-date-value"
              type="button"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-labelledby="calc-date calc-date-value"
              onClick={() => setOpen(true)}
              className={`${BOX} justify-between px-4 text-[17px] font-medium hover:border-ink/30`}
            >
              {start === today ? "Today" : date(start)}
              <svg viewBox="0 0 24 24" className="size-[18px] text-ink-3" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {open && (
              <DosePlanCalendar
                value={start}
                schedule={row.schedule}
                min={min}
                max={today + 365 * DAY}
                today={today}
                onPick={(day) => {
                  edit({ start: day });
                  // Long enough to see the dose days land on the calendar.
                  clearTimeout(closing.current);
                  closing.current = setTimeout(close, 380);
                }}
                onClose={close}
              />
            )}
          </div>
        </div>

        {missed !== null && (
          <div className="flex items-center justify-between text-[15px] text-ink-2">
            <span id="calc-missed">Missed doses</span>
            <div role="group" aria-labelledby="calc-missed" className="flex items-center rounded-xl border border-line text-ink">
              <button type="button" aria-label="Fewer" className="h-[42px] w-11 text-xl" onClick={() => setMissed(Math.max(0, missed - 1))}>
                −
              </button>
              <output className="min-w-7 text-center font-medium tabular-nums">{missed}</output>
              <button type="button" aria-label="More" className="h-[42px] w-11 text-xl" onClick={() => setMissed(missed + 1)}>
                +
              </button>
            </div>
          </div>
        )}

        <div className="-my-2 flex flex-wrap gap-x-5">
          <button type="button" className={MORE} onClick={addChange}>
            {changed ? "Dose changed again" : "Dose changed"}
          </button>
          {missed === null && (
            <button type="button" className={MORE} onClick={() => setMissed(1)}>
              Missed doses
            </button>
          )}
        </div>
      </div>

      <div className="rounded-b-3xl bg-[#fbe3d3] p-4 min-[380px]:p-5 md:flex md:flex-col md:justify-between md:rounded-[28px] md:p-7 lg:p-10">
        <div aria-live="polite">
          <p className="text-[15px] text-ink-2 lg:text-lg">{out.label}</p>
          <p
            className={`mt-1 text-balance text-[34px] font-medium leading-[1.08] tracking-[-0.025em] tabular-nums lg:mt-3 lg:text-[clamp(44px,4.6vw,76px)] ${
              out.value ? "" : "text-ink/25"
            }`}
          >
            {out.value ?? "–"}
          </p>
        </div>
        <div className="mt-6">
          <div className="relative h-2.5 rounded-full bg-white lg:h-4" aria-hidden>
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <div
                className="h-full rounded-full bg-brand transition-transform duration-300"
                style={{ transform: `translateX(${Math.min(100, (out.perKg / HIGH) * 100) - 100}%)` }}
              />
            </div>
            <span className="absolute -top-[3px] h-4 w-0.5 bg-ink lg:h-[22px]" style={{ left: `${(LOW / HIGH) * 100}%` }} />
          </div>
          <div className="relative mt-2.5 flex justify-between text-sm tabular-nums text-ink-2 lg:mt-4 lg:text-base">
            <span>
              <span className="font-medium text-ink">{Math.round(out.perKg)}</span> mg/kg
              <span className="sr-only"> so far</span>
            </span>
            <span className="absolute -translate-x-1/2" style={{ left: `${(LOW / HIGH) * 100}%` }} aria-hidden>
              {LOW}
            </span>
            <span aria-hidden>{HIGH}</span>
          </div>
          <p className="mt-5 text-balance text-sm text-ink-2 lg:mt-8 lg:text-[15px]">
            Not a stop date. Your dermatologist decides that.
          </p>
        </div>
      </div>
    </div>
  );
}
