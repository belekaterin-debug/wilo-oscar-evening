import { describe, expect, it } from "vitest";

import { LAUNCH_AT, buildIcs, countdown, googleCalendarUrl } from "@/lib/event";

describe("счётчик до пуска", () => {
  it("цель — 28 января 2027, 18:00 по Минску (UTC+3)", () => {
    expect(new Date(LAUNCH_AT).toISOString()).toBe("2027-01-28T15:00:00.000Z");
  });
  it("раскладывает остаток на дни, часы, минуты и секунды", () => {
    const now = LAUNCH_AT - ((2 * 24 + 3) * 3600 + 4 * 60 + 5) * 1000;
    expect(countdown(now)).toEqual({ days: 2, hours: 3, minutes: 4, seconds: 5, done: false });
  });
  it("после пуска показывает нули", () => {
    expect(countdown(LAUNCH_AT + 5000)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0, done: true });
  });
});

describe("событие для календаря", () => {
  it("идёт 28 января 2027 с 17:30 до 23:00 (UTC+3)", () => {
    const ics = buildIcs();
    expect(ics).toContain("DTSTART:20270128T143000Z");
    expect(ics).toContain("DTEND:20270128T200000Z");
    expect(new URL(googleCalendarUrl()).searchParams.get("dates")).toBe(
      "20270128T143000Z/20270128T200000Z",
    );
  });
  it("содержит название, место и описание", () => {
    const flat = buildIcs().replace(/\r\n /g, "");
    expect(flat).toContain("SUMMARY:Инженерный Оскар — Церемония награждения");
    expect(flat).toContain("LOCATION:Waldorf Astoria Minsk\\, ул. Янки Купалы\\, 27\\, Минск");
    expect(flat).toContain("Дресс-код: Black Tie / Cocktail.");
    const u = new URL(googleCalendarUrl()).searchParams;
    expect(u.get("text")).toBe("Инженерный Оскар — Церемония награждения");
    expect(u.get("location")).toBe("Waldorf Astoria Minsk, ул. Янки Купалы, 27, Минск");
  });
});
