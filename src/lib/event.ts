/** Дата и данные события. Все моменты заданы в UTC (Минск = UTC+3). */
export const LAUNCH_AT = Date.UTC(2027, 0, 28, 15, 0, 0); // 28.01.2027 18:00 UTC+3

export const CALENDAR_EVENT = {
  title: "Инженерный Оскар — Церемония награждения",
  startUtc: "20270128T143000Z", // 17:30 UTC+3
  endUtc: "20270128T200000Z", // 23:00 UTC+3
  location: "Waldorf Astoria Minsk, ул. Янки Купалы, 27, Минск",
  description: "Рабочая документация главного светского события. Дресс-код: Black Tie / Cocktail.",
} as const;

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

export function countdown(now: number, target: number = LAUNCH_AT): Countdown {
  const left = Math.max(0, Math.floor((target - now) / 1000));
  return {
    days: Math.floor(left / 86400),
    hours: Math.floor((left % 86400) / 3600),
    minutes: Math.floor((left % 3600) / 60),
    seconds: left % 60,
    done: left === 0,
  };
}

export function googleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: CALENDAR_EVENT.title,
    dates: `${CALENDAR_EVENT.startUtc}/${CALENDAR_EVENT.endUtc}`,
    location: CALENDAR_EVENT.location,
    details: CALENDAR_EVENT.description,
    ctz: "Europe/Minsk",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

const esc = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** Перенос строк длиннее 75 октетов (RFC 5545). */
function fold(line: string): string {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (bytes + n > (out.length === 0 ? 75 : 74)) {
      out.push(cur);
      cur = "";
      bytes = 0;
    }
    cur += ch;
    bytes += n;
  }
  out.push(cur);
  return out.join("\r\n ");
}

export function buildIcs(): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wilo//Engineering Oscar 2026//RU",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:oscar-by-2026@engineering-oscar",
    "DTSTAMP:20261216T000000Z",
    `DTSTART:${CALENDAR_EVENT.startUtc}`,
    `DTEND:${CALENDAR_EVENT.endUtc}`,
    `SUMMARY:${esc(CALENDAR_EVENT.title)}`,
    `LOCATION:${esc(CALENDAR_EVENT.location)}`,
    `DESCRIPTION:${esc(CALENDAR_EVENT.description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .map(fold)
    .join("\r\n")
    .concat("\r\n");
}

export function downloadIcs() {
  const blob = new Blob([buildIcs()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "engineering-oscar.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
