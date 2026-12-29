// Arithmetic behind the cumulative dose calculator. Days are UTC midnights in
// milliseconds, so daylight saving never adds or drops one.
export const DAY = 864e5;
export const LOW = 120; // mg per kg, conventional benchmark range
export const HIGH = 150;
export const LB_PER_KG = 2.20462;

/** Same schedules, in the same words, as the app. */
export const SCHEDULES = [
  { label: "Daily", every: 1, times: 1 },
  { label: "Twice a day", every: 1, times: 2 },
  { label: "Every 2 days", every: 2, times: 1 },
  { label: "Every 3 days", every: 3, times: 1 },
  { label: "Every 4 days", every: 4, times: 1 },
  { label: "Weekly", every: 7, times: 1 },
] as const;

export type Period = { mg: number; schedule: number; start: number };

/** Whether a dose falls on `day` for a schedule that began on `start`. */
export function isDoseDay(day: number, start: number, schedule: number) {
  return day >= start && ((day - start) / DAY) % SCHEDULES[schedule].every === 0;
}

const MAX_DAYS = 365 * 20;

/**
 * Walks the course day by day. `periods` must be in date order; each one runs
 * until the next begins. Today counts as taken. Missed doses come off at the
 * average dose so far, which pushes both dates back.
 */
export function courseFor(kg: number, periods: Period[], today: number, missed = 0) {
  const doseOn = (day: number) => {
    let current: Period | undefined;
    for (const p of periods) if (p.start <= day) current = p;
    return current && isDoseDay(day, current.start, current.schedule)
      ? current.mg * SCHEDULES[current.schedule].times
      : 0;
  };

  let scheduled = 0;
  let intakes = 0;
  for (let day = periods[0].start; day <= today; day += DAY) {
    const mg = doseOn(day);
    scheduled += mg;
    if (mg) intakes += 1;
  }
  const lost = intakes ? (scheduled / intakes) * Math.min(intakes, missed) : 0;

  let total = -lost;
  let low: number | null = null;
  let high: number | null = null;
  for (let i = 0, day = periods[0].start; i < MAX_DAYS && high === null; i += 1, day += DAY) {
    total += doseOn(day);
    if (low === null && total >= kg * LOW) low = day;
    if (total >= kg * HIGH) high = day;
  }
  return { perKg: (scheduled - lost) / kg, low, high };
}
