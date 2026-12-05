"use client";

import { useEffect, useMemo, useState } from "react";

export type CountdownValue = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isToday: boolean;
  age: number | null;
  targetLabel: string;
};

const ZERO: CountdownValue = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isToday: false,
  age: null,
  targetLabel: "",
};

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0);
}

/**
 * Counts down to the next occurrence of the month/day in `birthdayDate`.
 * Returns `null` until mounted so the server and client markup match.
 */
export function useCountdown(birthdayDate: string, tick = 1000) {
  const parsed = useMemo(() => {
    const [y, m, d] = birthdayDate.split("-").map(Number);
    const valid =
      Number.isFinite(m) && Number.isFinite(d) && m >= 1 && m <= 12 && d >= 1 && d <= 31;
    return { year: y, month: m, day: d, valid };
  }, [birthdayDate]);

  const [value, setValue] = useState<CountdownValue | null>(null);

  useEffect(() => {
    if (!parsed.valid) return;

    const compute = (): CountdownValue => {
      const now = new Date();
      const today = startOfDay(now);
      const isToday =
        now.getMonth() === parsed.month - 1 && now.getDate() === parsed.day;

      let year = now.getFullYear();
      if (!isToday) {
        const candidate = new Date(year, parsed.month - 1, parsed.day, 0, 0, 0, 0);
        if (candidate.getTime() < today.getTime()) year += 1;
      } else {
        year += 1;
      }

      const target = new Date(year, parsed.month - 1, parsed.day, 0, 0, 0, 0);
      const diff = Math.max(0, target.getTime() - now.getTime());

      const days = Math.floor(diff / 86_400_000);
      const hours = Math.floor((diff % 86_400_000) / 3_600_000);
      const minutes = Math.floor((diff % 3_600_000) / 60_000);
      const seconds = Math.floor((diff % 60_000) / 1000);

      const age =
        Number.isFinite(parsed.year) && parsed.year > 1900 && !isToday
          ? year - parsed.year
          : Number.isFinite(parsed.year) && parsed.year > 1900
            ? now.getFullYear() - parsed.year
            : null;

      return {
        days,
        hours,
        minutes,
        seconds,
        isToday,
        age,
        targetLabel: target.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
      };
    };

    setValue(compute());
    const id = window.setInterval(() => setValue(compute()), tick);
    return () => window.clearInterval(id);
  }, [parsed, tick]);

  const safe = value ?? ZERO;
  return {
    ...safe,
    ready: value !== null,
    numbers: [
      { label: "Days", value: safe.days },
      { label: "Hours", value: safe.hours },
      { label: "Minutes", value: safe.minutes },
      { label: "Seconds", value: safe.seconds },
    ],
  };
}
