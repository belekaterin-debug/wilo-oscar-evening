import { useState, type FormEvent } from "react";

import { CalendarButton } from "./CalendarButton";

const ENDPOINT = "https://formspree.io/f/mzeggolv";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "mt-1.5 w-full border border-input bg-ink/60 px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-gold-soft focus:ring-1 focus:ring-ring focus:outline-hidden disabled:opacity-60";
const labelClass = "block font-mono text-xs tracking-wide text-muted-foreground uppercase";

export function RsvpForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const field = (key: string, max: number) =>
      String(fd.get(key) ?? "")
        .trim()
        .slice(0, max);
    const payload = {
      name: field("name", 120),
      company: field("company", 160),
      phone: field("phone", 40),
      notes: field("notes", 1000),
    };
    if (!payload.name || !payload.company || !payload.phone) return;

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const locked = status === "sending" || status === "success";

  return (
    <div className="relative border-2 border-primary bg-card">
      <form onSubmit={onSubmit} className="grid gap-5 p-5 sm:p-8" inert={status === "success"}>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={labelClass}>
            ФИО Главного инженера вечера *
            <input
              name="name"
              type="text"
              required
              maxLength={120}
              autoComplete="name"
              disabled={locked}
              className={inputClass}
            />
          </label>
          <label className={labelClass}>
            Организация / Проектное бюро *
            <input
              name="company"
              type="text"
              required
              maxLength={160}
              autoComplete="organization"
              disabled={locked}
              className={inputClass}
            />
          </label>
        </div>
        <label className={labelClass}>
          Контактный телефон *
          <input
            name="phone"
            type="tel"
            required
            maxLength={40}
            autoComplete="tel"
            placeholder="+375 __ ___-__-__"
            disabled={locked}
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          Особые технические условия (пожелания по напиткам: вино белое, вино красное, водка,
          коньяк)
          <textarea
            name="notes"
            rows={3}
            maxLength={1000}
            disabled={locked}
            className={inputClass}
          />
        </label>

        {status === "error" && (
          <p role="alert" className="border border-stamp px-3 py-2 text-sm">
            Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз или позвоните
            организатору: +375 29 662-34-71.
          </p>
        )}

        <button
          type="submit"
          disabled={locked}
          className="bg-primary px-6 py-4 font-mono text-sm font-bold tracking-widest text-primary-foreground uppercase transition-colors hover:bg-gold-soft focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ink focus-visible:outline-hidden disabled:opacity-70 sm:text-base"
        >
          {status === "sending" ? "Согласование…" : "Согласовать проект (приду)"}
        </button>
      </form>

      {status === "success" && (
        <div
          role="status"
          className="absolute inset-0 flex flex-col items-center justify-center gap-5 overflow-y-auto bg-ink/90 p-4 sm:p-6 text-center"
        >
          <div className="stamp-hit border-4 border-primary p-1.5">
            <div className="border-2 border-stamp px-5 py-3 font-mono text-3xl font-bold tracking-[0.18em] text-stamp uppercase sm:px-8 sm:text-5xl">
              Утверждено
            </div>
          </div>
          <p className="max-w-md text-base leading-relaxed sm:text-lg">
            Штамп успешно поставлен! Ждем вас 18 февраля в 17:00 на красной дорожке в Waldorf Astoria
            Minsk.
          </p>
          <CalendarButton className="w-full max-w-md" />
        </div>
      )}
    </div>
  );
}
