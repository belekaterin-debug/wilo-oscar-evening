import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";

import { CalendarButton } from "@/components/invite/CalendarButton";
import { Countdown } from "@/components/invite/Countdown";
import { NodeDialog } from "@/components/invite/NodeDialog";
import { RsvpForm } from "@/components/invite/RsvpForm";
import { Schema } from "@/components/invite/Schema";
import { SheetFrame } from "@/components/invite/SheetFrame";
import { TitleBlock } from "@/components/invite/TitleBlock";
import { WiloLogo } from "@/components/invite/WiloLogo";
import { PROGRAM, guestName, type NodeId } from "@/lib/program";

const TITLE = "Инженерный Оскар 2026 — приглашение на церемонию";
const DESCRIPTION =
  "Рабочая документация главного светского события: 18 февраля, 17:00, Waldorf Astoria Minsk. Изучите схему вечера и согласуйте своё участие.";
const MAP_URL = "https://yandex.by/maps/?text=Waldorf%20Astoria%20Minsk";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { name?: string } => {
    const raw = search["name"];
    return typeof raw === "string" || typeof raw === "number" ? { name: String(raw) } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function SectionHead({
  code,
  title,
  children,
}: {
  code: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-6 sm:mb-8">
      <div className="inline-block bg-ink px-2.5 py-1 font-mono text-xs tracking-widest text-gold-soft uppercase">
        {code}
      </div>
      <h2 className="mt-3 text-2xl leading-tight font-bold tracking-tight uppercase sm:text-4xl">
        {title}
      </h2>
      {children && <p className="mt-3 max-w-2xl text-base font-medium sm:text-lg">{children}</p>}
    </header>
  );
}

function Index() {
  const { name } = Route.useSearch();
  const [active, setActive] = useState<NodeId | null>(null);
  const activeNode = PROGRAM.find((n) => n.id === active) ?? null;

  return (
    <div className="blueprint-bg min-h-screen">
      <SheetFrame />

      <main className="mx-auto max-w-6xl px-8 pt-10 pb-16 sm:px-14 sm:pt-16 sm:pb-24">
        {/* Блок 1 */}
        <section className="flex min-h-[78dvh] flex-col justify-center py-10">
          <a
            href="https://wilo.by"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Wilo — открыть сайт wilo.by в новой вкладке"
            className="mb-8 inline-block self-start transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-hidden sm:mb-10"
          >
            <WiloLogo priority className="h-10 sm:h-14" />
          </a>
          <div className="inline-block self-start bg-ink px-3 py-1.5 font-mono text-xs tracking-widest text-gold-soft sm:text-sm">
            ПРОЕКТ № OSCAR-BY-2026
          </div>
          <h1 className="mt-6 text-[clamp(2.4rem,9vw,6.5rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
            Инженерный
            <br />
            Оскар <span className="font-mono font-bold">2026</span>
          </h1>
          <div className="mt-6 h-px w-full bg-primary" />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed font-medium sm:text-xl">
            Рабочая документация главного светского события. Итоговая церемония награждения
            победителей конкурса «Энергоэффективность и инновации 2026».
          </p>
          <Countdown />
          <div className="mt-4 grid max-w-xl grid-cols-2 border border-primary bg-card font-mono text-sm">
            <div className="border-r border-border px-3 py-2.5">
              <div className="text-[10px] tracking-widest text-muted-foreground uppercase">
                Дата
              </div>
              <div className="mt-0.5 text-gold-soft">18 февраля, 17:00</div>
            </div>
            <div className="px-3 py-2.5">
              <div className="text-[10px] tracking-widest text-muted-foreground uppercase">
                Объект
              </div>
              <div className="mt-0.5 text-gold-soft">Waldorf Astoria Minsk</div>
            </div>
          </div>
          <a
            href="#schema"
            className="mt-8 inline-flex items-center gap-3 self-start font-mono text-sm font-medium underline decoration-primary underline-offset-4 hover:text-gold-soft"
          >
            <span aria-hidden="true">↓</span>
            Нажмите на элементы схемы, чтобы изучить спецификацию вечера.
          </a>
        </section>

        {/* Блок 2 */}
        <section id="schema" className="scroll-mt-10 py-10 sm:py-14">
          <SectionHead code="Лист 1 · Схема" title="Интерактивная схема вечера" />
          <div className="border-2 border-primary bg-card p-3 sm:p-6">
            <Schema onSelect={setActive} />
          </div>
        </section>

        {/* Блок 3 */}
        <section className="py-10 sm:py-14">
          <SectionHead code="Основная надпись" title="Штамп чертежа" />
          <TitleBlock guest={guestName(name)} />
        </section>

        {/* Блок 4 */}
        <section className="py-10 sm:py-14">
          <SectionHead code="Раздел ТР" title="Технический регламент" />
          <div className="grid border-2 border-primary bg-card md:grid-cols-2">
            <div className="border-b border-border p-5 sm:p-8 md:border-r md:border-b-0">
              <div className="font-mono text-xs tracking-widest text-gold-soft uppercase">
                ТР-1 · Требования к внешнему виду
              </div>
              <h3 className="mt-3 text-xl font-bold sm:text-2xl">
                Дресс-код: Black Tie / Cocktail
              </h3>
              <p className="mt-3 leading-relaxed">
                Вечерние платья, смокинги или костюмы. Допустимое отклонение от стандарта
                элегантности: <span className="font-mono text-gold-soft">±10%</span>.
              </p>
            </div>
            <div className="p-5 sm:p-8">
              <div className="font-mono text-xs tracking-widest text-gold-soft uppercase">
                ТР-2 · Точка привязки на местности
              </div>
              <h3 className="mt-3 text-xl font-bold sm:text-2xl">Waldorf Astoria Minsk</h3>
              <p className="mt-3 leading-relaxed">
                ул. Янки Купалы, 27, Минск. Метро: Немига, Купаловская, Октябрьская. Предусмотрен
                VIP-паркинг, если планируете ехать на авто, свяжитесь с организатором{" "}
                <a
                  href="tel:+375296623471"
                  className="font-mono whitespace-nowrap text-gold-soft underline underline-offset-4"
                >
                  +375 29 662-34-71
                </a>
                .
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 border border-primary px-5 py-3.5 text-center font-mono text-sm font-bold tracking-wider text-gold-soft uppercase transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                >
                  Построить трассировку маршрута <span aria-hidden="true">↗</span>
                </a>
                <CalendarButton className="w-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Блок 5 */}
        <section id="rsvp" className="scroll-mt-10 py-10 sm:py-14">
          <SectionHead code="Форма RSVP" title="Выдача разрешения на участие">
            Пожалуйста, согласуйте проект вашего присутствия заранее, чтобы мы зарезервировали за
            вами место в зале.
          </SectionHead>
          <RsvpForm />
        </section>

        <footer className="pt-6 text-center font-mono text-[11px] tracking-widest text-foreground/80 uppercase">
          OSCAR-BY-2026 · Лист 1 из 1 · Формат А1
        </footer>
      </main>

      <NodeDialog node={activeNode} onClose={() => setActive(null)} />
    </div>
  );
}
