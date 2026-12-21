import type { ReactNode } from "react";

import { WiloLogo } from "./WiloLogo";

function Cell({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`min-w-0 border-b border-border px-3 py-2.5 sm:px-4 ${className}`}>
      <div className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
        {label}
      </div>
      <div className="mt-1 font-medium break-words">{children}</div>
    </div>
  );
}

/** Основная надпись (штамп чертежа). */
export function TitleBlock({ guest }: { guest: string }) {
  return (
    <div className="border-2 border-primary bg-card">
      <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="md:border-r md:border-border">
          <Cell label="Разработал">Оргкомитет конкурса Wilo</Cell>
          <Cell label="Проверил">Главный режиссёр праздника</Cell>
          <Cell label="Утвердил" className="md:border-b-0">
            <span data-testid="approved-by" className="text-lg font-bold text-gold-soft">
              {guest}
            </span>
          </Cell>
        </div>
        <div className="flex flex-col">
          <Cell label="Объект" className="grow">
            <span className="text-xl font-bold sm:text-2xl">Waldorf Astoria Minsk</span>
            <span className="mt-0.5 block text-sm font-normal text-muted-foreground">
              г. Минск, ул. Янки Купалы, 27
            </span>
          </Cell>
          <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <Cell label="Стадия" className="border-r">
              <span className="font-mono">РП</span>{" "}
              <span className="text-sm font-normal text-muted-foreground">(Рабочий Праздник)</span>
            </Cell>
            <Cell label="Лист" className="border-r">
              <span className="font-mono">1</span>
            </Cell>
            <Cell label="Листов">
              <span className="font-mono">1</span>
            </Cell>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto]">
            <Cell label="Дата ввода в эксплуатацию" className="border-r border-b-0">
              <span className="font-mono text-lg text-gold-soft">18 февраля, 17:00</span>
            </Cell>
            <Cell label="Организация" className="border-b-0">
              <WiloLogo className="h-6 sm:h-7" />
            </Cell>
          </div>
        </div>
      </div>
    </div>
  );
}
