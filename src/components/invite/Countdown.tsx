import { useEffect, useState } from "react";

import { countdown } from "@/lib/event";

const pad = (n: number) => String(n).padStart(2, "0");

/** Табло КИП: отсчёт до 28.01.2027 18:00 (UTC+3). Значения появляются только в браузере. */
export function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const c = now === null ? null : countdown(now);
  const cells = [
    { label: "Дни", value: c ? pad(c.days) : "--" },
    { label: "Часы", value: c ? pad(c.hours) : "--" },
    { label: "Минуты", value: c ? pad(c.minutes) : "--" },
    { label: "Секунды", value: c ? pad(c.seconds) : "--" },
  ];

  return (
    <div className="mt-8 max-w-xl border-2 border-primary bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-2 font-mono text-[11px] tracking-widest text-gold-soft uppercase sm:text-xs">
        <span>До запуска системы осталось:</span>
        <span aria-hidden="true" className="shrink-0 text-muted-foreground">
          КИП-01
        </span>
      </div>
      <div
        role="timer"
        aria-label="До запуска системы осталось"
        data-testid="countdown"
        className="grid grid-cols-4 font-mono"
      >
        {cells.map((cell, i) => (
          <div
            key={cell.label}
            className={`relative px-1 py-3 text-center sm:py-4 ${i > 0 ? "border-l border-border" : ""}`}
          >
            {i > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-3 left-0 -translate-x-1/2 bg-ink px-0.5 text-2xl leading-none font-bold text-primary sm:top-4 sm:text-4xl"
              >
                :
              </span>
            )}
            <div className="text-3xl leading-none font-bold text-gold-soft tabular-nums sm:text-5xl">
              {cell.value}
            </div>
            <div className="mt-2 text-[10px] tracking-widest text-muted-foreground uppercase">
              {cell.label}
            </div>
          </div>
        ))}
      </div>
      {c?.done && (
        <div className="border-t border-border px-3 py-2 text-center font-mono text-xs tracking-widest text-gold-soft uppercase">
          Система запущена
        </div>
      )}
    </div>
  );
}
