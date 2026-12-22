"use client";

import { useState } from "react";

const LOW = 120; // mg per kg, conventional benchmark range
const HIGH = 150;
const LB_PER_KG = 2.20462;

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-sm text-ink-3">{hint}</span>}
    </label>
  );
}

const INPUT =
  "mt-2 h-12 w-full rounded-[10px] border border-line bg-white px-3.5 text-base text-ink tabular-nums outline-none transition-colors duration-150 placeholder:text-ink-3 focus:border-brand-ink";

export default function CumulativeDoseCalculator() {
  const [unit, setUnit] = useState<"kg" | "lb">("kg");
  const [weight, setWeight] = useState("");
  const [daily, setDaily] = useState("");
  const [taken, setTaken] = useState("");

  const w = parseFloat(weight);
  const kg = unit === "kg" ? w : w / LB_PER_KG;
  const valid = Number.isFinite(kg) && kg >= 30 && kg <= 250;
  const perDay = parseFloat(daily);
  const soFar = Math.max(0, parseFloat(taken) || 0);

  const low = kg * LOW;
  const high = kg * HIGH;
  const hasDaily = Number.isFinite(perDay) && perDay > 0 && perDay <= 200;
  const daysLow = hasDaily ? Math.max(0, Math.ceil((low - soFar) / perDay)) : null;
  const daysHigh = hasDaily ? Math.max(0, Math.ceil((high - soFar) / perDay)) : null;
  const progress = valid ? Math.min(100, (soFar / low) * 100) : 0;

  return (
    <div className="rounded-3xl border border-line bg-white p-5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Body weight">
          <span className="flex gap-2">
            <input
              className={INPUT}
              inputMode="decimal"
              placeholder={unit === "kg" ? "60" : "132"}
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              aria-label={`Body weight in ${unit}`}
            />
            <span className="mt-2 flex h-12 shrink-0 rounded-[10px] border border-line p-1">
              {(["kg", "lb"] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnit(u)}
                  aria-pressed={unit === u}
                  className={`w-11 rounded-md text-sm font-medium transition-colors duration-150 ${
                    unit === u ? "bg-ink text-white" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {u}
                </button>
              ))}
            </span>
          </span>
        </Field>
        <Field label="Daily dose (mg)" hint="Average per day">
          <input
            className={INPUT}
            inputMode="decimal"
            placeholder="40"
            value={daily}
            onChange={(e) => setDaily(e.target.value)}
          />
        </Field>
        <Field label="Taken so far (mg)" hint="Optional">
          <input
            className={INPUT}
            inputMode="decimal"
            placeholder="0"
            value={taken}
            onChange={(e) => setTaken(e.target.value)}
          />
        </Field>
      </div>

      <div
        aria-live="polite"
        className="mt-8 border-t border-line pt-6"
      >
        {valid ? (
          <>
            <p className="text-sm text-ink-2">
              Benchmark range at {LOW} to {HIGH} mg/kg
            </p>
            <p className="mt-1 text-4xl font-medium tabular-nums tracking-[-0.02em] text-ink sm:text-5xl">
              {fmt(low)} to {fmt(high)}{" "}
              <span className="text-xl text-ink-3 sm:text-2xl">mg</span>
            </p>
            {soFar > 0 && (
              <div className="mt-5">
                <div className="h-2 overflow-hidden rounded-full bg-page">
                  <div
                    className="h-full rounded-full bg-brand"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-2 text-sm text-ink-2">
                  {fmt(soFar)} mg so far, {Math.round(progress)}% of the lower
                  figure
                </p>
              </div>
            )}
            {daysLow !== null && daysHigh !== null && (
              <p className="mt-5 leading-relaxed text-ink-2">
                {daysHigh === 0 ? (
                  "You are already past the upper figure of this range."
                ) : (
                  <>
                    At {fmt(perDay)} mg a day, that is{" "}
                    <strong className="font-medium text-ink">
                      {fmt(daysLow)} to {fmt(daysHigh)} more days
                    </strong>{" "}
                    (about {Math.round(daysLow / 7)} to {Math.round(daysHigh / 7)}{" "}
                    weeks).
                  </>
                )}
              </p>
            )}
          </>
        ) : (
          <p className="text-ink-2">
            Enter your weight to see the range.
          </p>
        )}
        <p className="mt-5 text-sm leading-relaxed text-ink-3">
          This is arithmetic on a commonly cited benchmark, not a prescription.
          Your dermatologist sets your target and your dose.
        </p>
      </div>
    </div>
  );
}
